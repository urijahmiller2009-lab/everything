// Everything for Mac: a window on the live Everything site (same data and sync as the phone).
const { app, BrowserWindow, shell } = require('electron');

const APP_URL = process.env.EVERYTHING_URL || 'https://urijahmiller2009-lab.github.io/everything/';
const ORIGIN = new URL(APP_URL).origin;
let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 520, height: 900, minWidth: 380, minHeight: 600,
    title: 'Everything',
    backgroundColor: '#ffffff',
    titleBarStyle: 'hiddenInset',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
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

app.whenReady().then(createWindow);
app.on('activate', () => { if (!win) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
