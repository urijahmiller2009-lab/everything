// The only thing the Everything Project page can ask the Mac app to do: save your lines for the Übersicht widget.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('everythingDesktop', {
  writeLines: (list) => ipcRenderer.send('ep:lines', list),
});
