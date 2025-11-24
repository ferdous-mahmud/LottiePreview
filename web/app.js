// DOM Elements
const dropZone = document.getElementById('dropZone');
const previewContainer = document.getElementById('previewContainer');
const lottieContainer = document.getElementById('lottieContainer');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const fileName = document.getElementById('fileName');
const browseBtn = document.getElementById('browseBtn');
const removeBtn = document.getElementById('removeBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const playPauseBtn = document.getElementById('playPauseBtn');
const stopBtn = document.getElementById('stopBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const loopCheckbox = document.getElementById('loopCheckbox');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const sidebar = document.getElementById('sidebar');
const fileList = document.getElementById('fileList');
const aboutBtn = document.getElementById('aboutBtn');
const aboutModal = document.getElementById('aboutModal');
const closeAboutBtn = document.getElementById('closeAboutBtn');
const fileInput = document.getElementById('fileInput');

// File management
let loadedFiles = []; // Array to store all loaded files
let currentFileIndex = -1; // Currently selected file index
let animation = null;
let isPlaying = false;

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  document.body.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

// Highlight drop zone when item is dragged over it
['dragenter', 'dragover'].forEach(eventName => {
  dropZone.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
  dropZone.addEventListener(eventName, unhighlight, false);
});

function highlight() {
  dropZone.classList.add('drag-over');
}

function unhighlight() {
  dropZone.classList.remove('drag-over');
}

// Handle dropped files
dropZone.addEventListener('drop', handleDrop, false);

async function handleDrop(e) {
  const dt = e.dataTransfer;
  const files = dt.files;

  if (files.length > 0) {
    const validFiles = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isValidFile = file.type === 'application/json' || 
                         file.name.endsWith('.json') || 
                         file.name.endsWith('.lottie');
      
      if (isValidFile) {
        validFiles.push(file);
      }
    }
    
    if (validFiles.length > 0) {
      await processFiles(validFiles);
    } else {
      showError('Please drop valid .json or .lottie files');
    }
  }
}

// Browse button handler
browseBtn.addEventListener('click', () => {
  fileInput.click();
});

// File input change handler
fileInput.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files);
  if (files.length > 0) {
    await processFiles(files);
  }
  // Reset file input
  fileInput.value = '';
});

// Process files (works with browser File API)
async function processFiles(files) {
  const processedFiles = [];
  
  for (const file of files) {
    try {
      let fileContent;
      
      if (file.name.endsWith('.lottie')) {
        // Extract animation from .lottie ZIP file
        fileContent = await extractLottieFile(file);
      } else {
        // Read JSON file directly
        fileContent = await readFileAsText(file);
      }
      
      processedFiles.push({
        success: true,
        content: fileContent,
        fileName: file.name,
        filePath: file.name
      });
    } catch (error) {
      processedFiles.push({
        success: false,
        error: error.message,
        fileName: file.name,
        filePath: file.name
      });
    }
  }
  
  addFiles(processedFiles);
}

// Read file as text using FileReader
function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = (e) => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

// Extract animation from .lottie file using JSZip
async function extractLottieFile(file) {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);
  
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

// Remove button handler (remove current file)
removeBtn.addEventListener('click', () => {
  if (currentFileIndex >= 0) {
    removeFile(currentFileIndex);
  }
});

// Clear all button handler
clearAllBtn.addEventListener('click', () => {
  clearAllFiles();
});

// About button handler
aboutBtn.addEventListener('click', () => {
  aboutModal.classList.remove('hidden');
});

// Close about modal handlers
closeAboutBtn.addEventListener('click', () => {
  aboutModal.classList.add('hidden');
});

// Close modal when clicking overlay
aboutModal.addEventListener('click', (e) => {
  if (e.target === aboutModal || e.target.classList.contains('modal-overlay')) {
    aboutModal.classList.add('hidden');
  }
});

// Set current year for copyright
document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Play/Pause button handler
playPauseBtn.addEventListener('click', () => {
  if (!animation) return;

  if (isPlaying) {
    animation.pause();
    isPlaying = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
  } else {
    animation.play();
    isPlaying = true;
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
  }
});

// Stop button handler
stopBtn.addEventListener('click', () => {
  if (!animation) return;

  animation.stop();
  isPlaying = false;
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');
});

// Speed slider handler
speedSlider.addEventListener('input', (e) => {
  const speed = parseFloat(e.target.value);
  speedValue.textContent = `${speed}x`;
  
  if (animation) {
    animation.setSpeed(speed);
  }
});

// Loop checkbox handler
loopCheckbox.addEventListener('change', (e) => {
  if (animation) {
    animation.loop = e.target.checked;
  }
});

// Add files to the list
function addFiles(files) {
  let firstValidIndex = -1;
  
  files.forEach((file, index) => {
    if (file.success) {
      loadedFiles.push({
        content: file.content,
        fileName: file.fileName,
        filePath: file.filePath,
        error: null
      });
      
      if (firstValidIndex === -1) {
        firstValidIndex = loadedFiles.length - 1;
      }
    } else {
      loadedFiles.push({
        content: null,
        fileName: file.fileName,
        filePath: file.filePath,
        error: file.error
      });
    }
  });
  
  updateFileList();
  showSidebar();
  hideError();
  
  // If this is the first file(s) added, select the first valid one
  if (currentFileIndex === -1 && firstValidIndex !== -1) {
    selectFile(firstValidIndex);
  }
}

// Update the file list UI
function updateFileList() {
  fileList.innerHTML = '';
  
  loadedFiles.forEach((file, index) => {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    
    if (file.error) {
      fileItem.classList.add('error');
    }
    
    if (index === currentFileIndex) {
      fileItem.classList.add('active');
    }
    
    const icon = document.createElement('span');
    icon.className = 'file-item-icon';
    icon.textContent = file.error ? '⚠️' : '📄';
    
    const content = document.createElement('div');
    content.className = 'file-item-content';
    
    const name = document.createElement('span');
    name.className = 'file-item-name';
    name.textContent = file.fileName;
    name.title = file.fileName;
    
    content.appendChild(name);
    
    if (file.error) {
      const errorMsg = document.createElement('span');
      errorMsg.className = 'file-item-error';
      errorMsg.textContent = file.error;
      content.appendChild(errorMsg);
    }
    
    fileItem.appendChild(icon);
    fileItem.appendChild(content);
    
    // Click handler to select file
    if (!file.error) {
      fileItem.addEventListener('click', () => {
        selectFile(index);
      });
    }
    
    fileList.appendChild(fileItem);
  });
}

// Select and preview a file
function selectFile(index) {
  if (index < 0 || index >= loadedFiles.length) return;
  
  const file = loadedFiles[index];
  
  if (file.error) {
    showError(`Cannot preview: ${file.error}`);
    return;
  }
  
  currentFileIndex = index;
  updateFileList();
  loadLottieAnimation(file.content, file.fileName);
}

// Remove a file from the list
function removeFile(index) {
  if (index < 0 || index >= loadedFiles.length) return;
  
  loadedFiles.splice(index, 1);
  
  // Clear animation if we're removing the current file
  if (index === currentFileIndex) {
    clearAnimation();
    currentFileIndex = -1;
    
    // Try to select another file
    if (loadedFiles.length > 0) {
      const nextIndex = Math.min(index, loadedFiles.length - 1);
      const nextFile = loadedFiles[nextIndex];
      
      if (!nextFile.error) {
        selectFile(nextIndex);
      } else {
        // Find the next valid file
        const validIndex = loadedFiles.findIndex(f => !f.error);
        if (validIndex !== -1) {
          selectFile(validIndex);
        } else {
          showDropZone();
        }
      }
    } else {
      showDropZone();
    }
  } else if (index < currentFileIndex) {
    currentFileIndex--;
  }
  
  updateFileList();
  
  // Hide sidebar if no files left
  if (loadedFiles.length === 0) {
    hideSidebar();
  }
}

// Clear all files
function clearAllFiles() {
  loadedFiles = [];
  currentFileIndex = -1;
  clearAnimation();
  updateFileList();
  hideSidebar();
  showDropZone();
}

// Load and display Lottie animation
function loadLottieAnimation(jsonContent, name) {
  try {
    // Clear any existing animation
    clearAnimation();

    // Parse JSON
    const animationData = JSON.parse(jsonContent);

    // Validate Lottie JSON
    if (!animationData.v || !animationData.layers) {
      showError('Invalid Lottie file format');
      return;
    }

    // Hide drop zone and error message
    hideError();
    dropZone.classList.add('hidden');
    previewContainer.classList.remove('hidden');

    // Set file name
    fileName.textContent = name;

    // Load animation
    animation = lottie.loadAnimation({
      container: lottieContainer,
      renderer: 'svg',
      loop: loopCheckbox.checked,
      autoplay: true,
      animationData: animationData
    });

    // Set initial speed
    animation.setSpeed(parseFloat(speedSlider.value));

    // Update play/pause state
    isPlaying = true;
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');

    // Add event listeners
    animation.addEventListener('complete', () => {
      if (!loopCheckbox.checked) {
        isPlaying = false;
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
      }
    });

  } catch (error) {
    showError(`Failed to load animation: ${error.message}`);
    console.error('Lottie load error:', error);
  }
}

// Clear animation
function clearAnimation() {
  if (animation) {
    animation.destroy();
    animation = null;
  }
  lottieContainer.innerHTML = '';
  isPlaying = false;
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');
}

// Show drop zone
function showDropZone() {
  previewContainer.classList.add('hidden');
  dropZone.classList.remove('hidden');
  hideError();
}

// Show sidebar
function showSidebar() {
  sidebar.classList.remove('hidden');
}

// Hide sidebar
function hideSidebar() {
  sidebar.classList.add('hidden');
}

// Show error message
function showError(message) {
  errorText.textContent = message;
  errorMessage.classList.remove('hidden');
  setTimeout(() => {
    hideError();
  }, 5000);
}

// Hide error message
function hideError() {
  errorMessage.classList.add('hidden');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Escape - close modal or clear animation
  if (e.code === 'Escape') {
    if (!aboutModal.classList.contains('hidden')) {
      aboutModal.classList.add('hidden');
      return;
    }
  }
  
  // Space bar - play/pause
  if (e.code === 'Space' && animation) {
    e.preventDefault();
    playPauseBtn.click();
  }
  
  // Delete - remove current file
  if ((e.code === 'Delete' || e.code === 'Backspace') && currentFileIndex >= 0 && !e.target.matches('input')) {
    e.preventDefault();
    removeFile(currentFileIndex);
  }
  
  // Arrow keys - speed control (when Shift is pressed) or navigate files
  if (e.code === 'ArrowUp') {
    if (e.shiftKey && animation) {
      e.preventDefault();
      const newSpeed = Math.min(3, parseFloat(speedSlider.value) + 0.25);
      speedSlider.value = newSpeed;
      speedSlider.dispatchEvent(new Event('input'));
    } else if (currentFileIndex > 0) {
      e.preventDefault();
      // Find previous valid file
      for (let i = currentFileIndex - 1; i >= 0; i--) {
        if (!loadedFiles[i].error) {
          selectFile(i);
          break;
        }
      }
    }
  }
  
  if (e.code === 'ArrowDown') {
    if (e.shiftKey && animation) {
      e.preventDefault();
      const newSpeed = Math.max(0.25, parseFloat(speedSlider.value) - 0.25);
      speedSlider.value = newSpeed;
      speedSlider.dispatchEvent(new Event('input'));
    } else if (currentFileIndex < loadedFiles.length - 1) {
      e.preventDefault();
      // Find next valid file
      for (let i = currentFileIndex + 1; i < loadedFiles.length; i++) {
        if (!loadedFiles[i].error) {
          selectFile(i);
          break;
        }
      }
    }
  }
});

