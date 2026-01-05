import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = process.env.NODE_ENV !== 'production';

function createGadgetWindow() {
  const win = new BrowserWindow({
    width: 350,
    minWidth: 250,
    height: 500,
    transparent: false,
    backgroundColor: '#00000000',
    frame: false,
    thickFrame: true,
    hasShadow: true,
    alwaysOnTop: true,
    resizable: true,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const devUrl = 'http://localhost:3000';
  const prodUrl = `file://${path.join(__dirname, '..', 'out', 'index.html')}`;

  const loadUrl = isDev ? devUrl : prodUrl;

  win.loadURL(loadUrl).catch(err => console.error('Failed to load URL', err));

  if (isDev) {
    win.webContents.openDevTools({ mode: 'detach' });
  }
}

app.whenReady().then(() => {
  createGadgetWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createGadgetWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});