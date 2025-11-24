const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  openFileDialog: () => ipcRenderer.invoke('open-file-dialog'),
  readFiles: (filePaths) => ipcRenderer.invoke('read-files', filePaths),
  openExternal: (url) => ipcRenderer.invoke('open-external', url)
});

