import { app, BrowserWindow, Menu } from 'electron';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { registerQuestionsIpc } from './questionsIpc';
import { registerGameIpc } from './gameIpc';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// O isolamento dos testes deve valer também para os arquivos próprios do aplicativo.
const customUserData = app.commandLine.getSwitchValue('user-data-dir');
if (customUserData) {
  const userData = path.resolve(customUserData);
  mkdirSync(userData, { recursive: true });
  app.setPath('userData', userData);
  app.setPath('sessionData', userData);
}

// Em desenvolvimento o vite-plugin-electron injeta a URL do servidor do Vite
const DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;
const RENDERER_DIST = path.join(__dirname, '../dist');
const RENDERER_URL = pathToFileURL(path.join(RENDERER_DIST, 'index.html')).href;

const isTrustedUrl = (url: string) => (DEV_SERVER_URL ? url.startsWith(DEV_SERVER_URL) : url.startsWith(RENDERER_URL));

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 1280,
    minHeight: 720,
    show: false,
    title: 'Show do Cristão',
    backgroundColor: '#090b0e',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
  });

  // F11 alterna a tela cheia e Esc sai dela
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      event.preventDefault();
      win.setFullScreen(!win.isFullScreen());
    } else if (input.key === 'Escape' && win.isFullScreen()) {
      event.preventDefault();
      win.setFullScreen(false);
    }
  });

  if (DEV_SERVER_URL) {
    win.loadURL(DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'));
  }
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  Menu.setApplicationMenu(null);

  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    const waitForQuestions = registerQuestionsIpc(isTrustedUrl);
    const waitForGame = registerGameIpc(isTrustedUrl);
    app.on('window-all-closed', async () => {
      if (process.platform === 'darwin') return;
      await Promise.all([waitForQuestions(), waitForGame()]);
      if (BrowserWindow.getAllWindows().length === 0) app.quit();
    });
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

}
