const { app, BrowserWindow, ipcMain, desktopCapturer } = require('electron');
const path = require('node:path');

function createWindow() {

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadURL('http://localhost:3000');

  ipcMain.handle('capture', async () => {

    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: { width: 1920, height: 1080 }
    });

    return sources[0].thumbnail.toDataURL();
  });
}

app.whenReady().then(createWindow);