const { app, BrowserWindow, ipcMain, shell } = require('electron');
const { exec } = require('child_process');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    icon: path.join(__dirname, 'assets/icon.ico'),
    frame: true,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#0c0c0c'
  });

  mainWindow.loadFile('index.html');
  
  // Open DevTools for debugging
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers for System Operations
ipcMain.on('open-app', (event, appName) => {
  console.log('Opening app:', appName);
  
  const commands = {
    'notepad': 'notepad.exe',
    'calculator': 'calc.exe',
    'paint': 'mspaint.exe',
    'word': 'winword.exe',
    'excel': 'excel.exe',
    'powerpoint': 'powerpnt.exe',
    'cmd': 'cmd.exe',
    'powershell': 'powershell.exe',
    'explorer': 'explorer.exe',
    'chrome': 'chrome.exe',
    'firefox': 'firefox.exe',
    'edge': 'msedge.exe',
    'control panel': 'control.exe',
    'task manager': 'taskmgr.exe',
    'regedit': 'regedit.exe',
    'services': 'services.msc',
    'disk management': 'diskmgmt.msc',
    'event viewer': 'eventvwr.msc'
  };

  const appCommand = commands[appName.toLowerCase()];
  
  if (appCommand) {
    exec(`start ${appCommand}`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error opening ${appName}:`, error);
        event.reply('app-response', `Error opening ${appName}: ${error.message}`);
      } else {
        console.log(`${appName} opened successfully`);
        event.reply('app-response', `${appName} opened successfully on your PC.`);
      }
    });
  } else {
    // Try to open via shell for other applications
    exec(`start ${appName}`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error opening ${appName}:`, error);
        event.reply('app-response', `Could not open ${appName}. Please check if it's installed.`);
      } else {
        event.reply('app-response', `${appName} opened successfully.`);
      }
    });
  }
});

ipcMain.on('open-file', (event, filePath) => {
  shell.openPath(filePath).then(() => {
    event.reply('file-response', `File opened: ${filePath}`);
  }).catch(err => {
    event.reply('file-response', `Error opening file: ${err.message}`);
  });
});

ipcMain.on('open-folder', (event, folderPath) => {
  shell.openPath(folderPath).then(() => {
    event.reply('folder-response', `Folder opened: ${folderPath}`);
  }).catch(err => {
    event.reply('folder-response', `Error opening folder: ${err.message}`);
  });
});

ipcMain.on('get-system-info', (event) => {
  const os = require('os');
  const systemInfo = {
    platform: process.platform,
    arch: process.arch,
    cpus: os.cpus().length,
    totalMemory: Math.round(os.totalmem() / (1024 * 1024 * 1024)) + ' GB',
    freeMemory: Math.round(os.freemem() / (1024 * 1024 * 1024)) + ' GB',
    hostname: os.hostname(),
    userInfo: os.userInfo().username,
    uptime: Math.round(os.uptime() / 3600) + ' hours',
    networkInterfaces: Object.keys(os.networkInterfaces()).length + ' interfaces'
  };
  
  event.reply('system-info-response', systemInfo);
});

ipcMain.on('shutdown-pc', (event, action) => {
  let command;
  switch(action) {
    case 'shutdown':
      command = 'shutdown /s /t 0';
      break;
    case 'restart':
      command = 'shutdown /r /t 0';
      break;
    case 'sleep':
      command = 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0';
      break;
    case 'lock':
      command = 'rundll32.exe user32.dll,LockWorkStation';
      break;
    default:
      command = 'shutdown /s /t 0';
  }
  
  exec(command, (error) => {
    if (error) {
      event.reply('shutdown-response', `Error: ${error.message}`);
    } else {
      event.reply('shutdown-response', `${action} command sent successfully.`);
    }
  });
});

ipcMain.on('close-app', (event, appName) => {
  const commands = {
    'notepad': 'taskkill /IM notepad.exe /F',
    'calculator': 'taskkill /IM calculator.exe /F',
    'paint': 'taskkill /IM mspaint.exe /F',
    'word': 'taskkill /IM winword.exe /F',
    'excel': 'taskkill /IM excel.exe /F',
    'powerpoint': 'taskkill /IM powerpnt.exe /F',
    'chrome': 'taskkill /IM chrome.exe /F',
    'firefox': 'taskkill /IM firefox.exe /F',
    'edge': 'taskkill /IM msedge.exe /F'
  };
  
  const killCommand = commands[appName.toLowerCase()];
  
  if (killCommand) {
    exec(killCommand, (error) => {
      if (error) {
        event.reply('close-response', `Could not close ${appName}: ${error.message}`);
      } else {
        event.reply('close-response', `${appName} closed successfully.`);
      }
    });
  } else {
    event.reply('close-response', `Cannot close ${appName} automatically.`);
  }
});
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const { exec, spawn } = require('child_process');
const path = require('path');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        icon: path.join(__dirname, 'icon.ico'),
        title: 'JARVIS - Windows Assistant',
        backgroundColor: '#0c0c0c'
    });

    mainWindow.loadFile('index.html');
    
    // Open DevTools (remove in production)
    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(createWindow);

// IPC Handlers
ipcMain.on('open-app', (event, appName) => {
    const apps = {
        'notepad': 'notepad.exe',
        'calculator': 'calc.exe',
        'paint': 'mspaint.exe',
        'word': 'winword.exe',
        'excel': 'excel.exe',
        'powerpoint': 'powerpnt.exe',
        'cmd': 'cmd.exe',
        'powershell': 'powershell.exe',
        'explorer': 'explorer.exe',
        'chrome': 'chrome.exe',
        'firefox': 'firefox.exe',
        'edge': 'msedge.exe'
    };
    
    if (apps[appName]) {
        exec(`start ${apps[appName]}`, (error) => {
            if (error) {
                event.reply('app-response', `Error: ${error.message}`);
            } else {
                event.reply('app-response', `${appName} opened successfully`);
            }
        });
    } else {
        event.reply('app-response', `Application "${appName}" not found`);
    }
});

ipcMain.on('get-system-info', (event) => {
    const os = require('os');
    const info = {
        hostname: os.hostname(),
        userInfo: os.userInfo().username,
        platform: os.platform(),
        arch: os.arch(),
        cpus: os.cpus().length,
        totalMemory: Math.round(os.totalmem() / (1024 * 1024 * 1024)) + ' GB',
        freeMemory: Math.round(os.freemem() / (1024 * 1024 * 1024)) + ' GB',
        uptime: Math.round(os.uptime() / 3600) + ' hours',
        networkInterfaces: Object.keys(os.networkInterfaces()).length
    };
    event.reply('system-info-response', info);
});

ipcMain.on('shutdown-pc', (event, action) => {
    let command;
    switch(action) {
        case 'shutdown': command = 'shutdown /s /t 0'; break;
        case 'restart': command = 'shutdown /r /t 0'; break;
        case 'lock': command = 'rundll32.exe user32.dll,LockWorkStation'; break;
        case 'sleep': command = 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0'; break;
        default: command = 'shutdown /s /t 0';
    }
    
    exec(command, (error) => {
        if (error) {
            event.reply('shutdown-response', `Error: ${error.message}`);
        } else {
            event.reply('shutdown-response', `${action} command executed`);
        }
    });
});