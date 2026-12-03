// Windows app: opens Ayla's World (the same app as the iPhone link) in its own child-safe window.
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const HOME = 'https://ityoucef-dotcom.github.io/ayla/';
const ALLOWED = ['ityoucef-dotcom.github.io', 'www.youtube-nocookie.com', 'www.youtube.com'];

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 820, minWidth: 360, minHeight: 560,
    title: "Ayla's World", backgroundColor: '#c9ecff', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  win.removeMenu();
  // the child can never leave the app: no new windows, no navigation to other sites
  // parents' ⬇️ button: open YouTube in the normal browser (where it can be downloaded); nothing else opens
  win.webContents.setWindowOpenHandler(({ url }) => {
    try { if (/^(www\.|m\.)?youtube\.com$|^youtu\.be$/.test(new URL(url).host)) shell.openExternal(url); } catch { /* ignore */ }
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    try { if (!ALLOWED.includes(new URL(url).host) && !url.startsWith('file:')) e.preventDefault(); } catch { e.preventDefault(); }
  });
  win.webContents.on('did-fail-load', (_e, code, _d, url, isMain) => {
    if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
  });
  win.loadURL(HOME);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
