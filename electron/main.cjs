const { app, BrowserWindow } = require('electron');
const path = require('path');

// Geliştirme ortamında mıyız?
const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // Basitlik için (Prodüksiyonda preload kullanmak daha güvenlidir ama şimdilik yeterli)
    },
    autoHideMenuBar: true, // Menü çubuğunu gizle
    icon: path.join(__dirname, '../public/icon.png') // İkon (daha sonra eklenebilir)
  });

  // Geliştirme ortamındaysak localhost'tan yükle, değilse build klasöründen
  if (isDev) {
    win.loadURL('http://localhost:5173');
    // win.webContents.openDevTools(); // Geliştirici konsolunu aç
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
