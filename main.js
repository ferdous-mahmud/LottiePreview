const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const JSZip = require('jszip');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    backgroundColor: '#1e1e1e',
    titleBarStyle: 'default',
    show: false
  });

  mainWindow.loadFile('index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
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

// Helper function to extract animation from .lottie file
async function extractLottieFile(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const zip = await JSZip.loadAsync(fileBuffer);
  
  let animationContent = null;
  
  // Strategy 1: Check for data.json in the root (most common in .lottie files)
  if (zip.files['data.json']) {
    animationContent = await zip.files['data.json'].async('string');
    return animationContent;
  }
  
  // Strategy 2: Try to read manifest.json to find the default animation
  if (zip.files['manifest.json']) {
    try {
      const manifestContent = await zip.files['manifest.json'].async('string');
      const manifest = JSON.parse(manifestContent);
      
      // Get the first animation from manifest
      if (manifest.animations && manifest.animations.length > 0) {
        const animId = manifest.animations[0].id;
        // Try different possible paths
        const possiblePaths = [
          `animations/${animId}.json`,
          `${animId}.json`,
          `animations/${animId}`
        ];
        
        for (const animPath of possiblePaths) {
          if (zip.files[animPath]) {
            animationContent = await zip.files[animPath].async('string');
            return animationContent;
          }
        }
      }
    } catch (error) {
      console.error('Error reading manifest:', error);
    }
  }
  
  // Strategy 3: Look for JSON files in animations folder
  const animationFiles = Object.keys(zip.files).filter(name => 
    name.startsWith('animations/') && name.endsWith('.json') && !zip.files[name].dir
  );
  
  if (animationFiles.length > 0) {
    animationContent = await zip.files[animationFiles[0]].async('string');
    return animationContent;
  }
  
  // Strategy 4: Look for any JSON file (excluding manifest.json)
  const jsonFiles = Object.keys(zip.files).filter(name => 
    name.endsWith('.json') && 
    name !== 'manifest.json' && 
    !zip.files[name].dir
  );
  
  if (jsonFiles.length > 0) {
    animationContent = await zip.files[jsonFiles[0]].async('string');
    return animationContent;
  }
  
  // If nothing found, list all files for debugging
  const allFiles = Object.keys(zip.files).filter(name => !zip.files[name].dir);
  throw new Error(`No animation JSON found in .lottie file. Files found: ${allFiles.join(', ')}`);
}

// Handle file open dialog (now supports multiple files)
ipcMain.handle('open-file-dialog', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Lottie Files', extensions: ['json', 'lottie'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const files = [];
    
    for (const filePath of result.filePaths) {
      const fileName = path.basename(filePath);
      const ext = path.extname(filePath).toLowerCase();
      
      try {
        let fileContent;
        
        if (ext === '.lottie') {
          // Extract animation from .lottie ZIP file
          fileContent = await extractLottieFile(filePath);
        } else {
          // Read JSON file directly
          fileContent = fs.readFileSync(filePath, 'utf-8');
        }
        
        files.push({
          success: true,
          content: fileContent,
          fileName: fileName,
          filePath: filePath
        });
      } catch (error) {
        files.push({
          success: false,
          error: error.message,
          fileName: fileName,
          filePath: filePath
        });
      }
    }
    
    return { success: true, files };
  }

  return { success: false, error: 'No file selected' };
});

// Handle file read from drag and drop (now supports multiple files)
ipcMain.handle('read-files', async (event, filePaths) => {
  const files = [];
  
  for (const filePath of filePaths) {
    const fileName = path.basename(filePath);
    const ext = path.extname(filePath).toLowerCase();
    
    try {
      let fileContent;
      
      if (ext === '.lottie') {
        // Extract animation from .lottie ZIP file
        fileContent = await extractLottieFile(filePath);
      } else {
        // Read JSON file directly
        fileContent = fs.readFileSync(filePath, 'utf-8');
      }
      
      files.push({
        success: true,
        content: fileContent,
        fileName: fileName,
        filePath: filePath
      });
    } catch (error) {
      files.push({
        success: false,
        error: error.message,
        fileName: fileName,
        filePath: filePath
      });
    }
  }
  
  return { success: true, files };
});

// Handle opening external URLs
ipcMain.handle('open-external', async (event, url) => {
  try {
    await shell.openExternal(url);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

