// Everything Project for Mac: a window on the live Everything site (same data and sync as the phone).
const { app, BrowserWindow, shell, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');
// Same idea as Recomp: the page hands over your lines, the app saves them where the Übersicht widget reads them.
const OUT_DIR = path.join(app.getPath('home'), 'Library', 'Application Support', 'Everything Project');
const OUT_FILE = path.join(OUT_DIR, 'lines.json');

const APP_URL = process.env.EVERYTHING_URL || 'https://urijahmiller2009-lab.github.io/everything/';
const ORIGIN = new URL(APP_URL).origin;
let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 520, height: 900, minWidth: 380, minHeight: 600,
    title: 'Everything Project',
    backgroundColor: '#ffffff',
    titleBarStyle: 'hiddenInset',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false },
  });
  win.on('page-title-updated', e => e.preventDefault());
  win.loadURL(APP_URL);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (new URL(url).origin !== ORIGIN) { e.preventDefault(); shell.openExternal(url); }
  });
  win.on('closed', () => { win = null; });
}

ipcMain.on('ep:lines', (e, list) => {
  if (!e.senderFrame || new URL(e.senderFrame.url).origin !== ORIGIN || !Array.isArray(list)) return;
  try {
    const clean = list.slice(0, 2000).map(x => ({ section: String(x.section || '').slice(0, 60), text: String(x.text || '').slice(0, 400), mine: !!x.mine }));
    fs.mkdirSync(OUT_DIR, { recursive: true });
    const tmp = OUT_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ updated: new Date().toISOString(), lines: clean }));
    fs.renameSync(tmp, OUT_FILE);
  } catch (err) { console.error('could not write lines.json', err); }
});

app.whenReady().then(createWindow);
app.on('activate', () => { if (!win) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
