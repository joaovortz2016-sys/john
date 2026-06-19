const { app, BrowserWindow, Menu, shell, ipcMain, dialog } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1150,
    minHeight: 700,
    title: 'MercaFácil — Sistema de Gestão',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    backgroundColor: '#0d0f14',
    show: false,
  });

  mainWindow.loadFile('index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Menu
  const menu = Menu.buildFromTemplate([
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Exportar Backup',
          accelerator: 'CmdOrCtrl+S',
          click: () => mainWindow.webContents.executeJavaScript('exportarDB()')
        },
        { type: 'separator' },
        {
          label: 'Sair',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Alt+F4',
          click: () => app.quit()
        }
      ]
    },
    {
      label: 'Operação',
      submenu: [
        {
          label: 'Dashboard',
          accelerator: 'F1',
          click: () => mainWindow.webContents.executeJavaScript("navigate('dashboard')")
        },
        {
          label: 'Abrir Caixa (PDV)',
          accelerator: 'F2',
          click: () => mainWindow.webContents.executeJavaScript("navigate('pdv')")
        },
        {
          label: 'Ordens de Serviço',
          accelerator: 'F3',
          click: () => mainWindow.webContents.executeJavaScript("navigate('os')")
        },
        {
          label: 'Estoque',
          accelerator: 'F4',
          click: () => mainWindow.webContents.executeJavaScript("navigate('estoque')")
        },
        {
          label: 'Relatórios',
          accelerator: 'F5',
          click: () => mainWindow.webContents.executeJavaScript("navigate('relatorios')")
        }
      ]
    },
    {
      label: 'Visualizar',
      submenu: [
        { role: 'reload', label: 'Recarregar' },
        { role: 'togglefullscreen', label: 'Tela Cheia' },
        { type: 'separator' },
        { role: 'zoomIn', label: 'Aumentar Zoom' },
        { role: 'zoomOut', label: 'Diminuir Zoom' },
        { role: 'resetZoom', label: 'Zoom Padrão' }
      ]
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre o MercaFácil',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Sobre o MercaFácil',
              message: 'MercaFácil v2.0',
              detail: 'Sistema completo de gestão para mercadinhos e assistências técnicas.\n\nMódulos: PDV, Estoque, Notas de Compra, Ordens de Serviço, RMA/Trocas, Transferências entre Lojas e Relatórios.\n\nDesenvolvido com Electron + SQLite\n\n© 2024 MercaFácil'
            });
          }
        }
      ]
    }
  ]);

  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
