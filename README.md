# Lottie Preview

A beautiful, cross-platform desktop application for previewing Lottie animations on macOS and Windows. Built with Electron.js and lottie-web.

## Features

- 🎨 **Modern Glass UI** - Beautiful, intuitive interface with glass morphism design
- 🖱️ **Drag & Drop** - Simply drag and drop your Lottie files (single or multiple)
- 📁 **File Browser** - Browse and select files using native file dialogs (multi-selection supported)
- 📋 **File List** - Manage multiple files with an organized sidebar
- 🔄 **Quick Switching** - Switch between loaded animations instantly
- ▶️ **Playback Controls** - Play, pause, and stop animations
- ⚡ **Speed Control** - Adjust animation speed from 0.25x to 3x
- 🔄 **Loop Toggle** - Enable or disable animation looping
- ⌨️ **Keyboard Shortcuts** - Quick controls for better workflow
- ℹ️ **About Section** - View app info, version, and developer credits
- 🖥️ **Cross-Platform** - Works on both macOS and Windows

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Running the App

To start the application in development mode:

```bash
npm start
```

### Building for Distribution

#### Build for macOS:

```bash
npm run build:mac
```

This will create a `.dmg` and `.zip` file in the `dist` folder.

#### Build for Windows:

```bash
npm run build:win
```

This will create an installer and portable executable in the `dist` folder.

#### Build for both platforms:

```bash
npm run build
```

## How to Use

### Loading Lottie Files

1. **Drag & Drop**: Drag one or multiple `.json` or `.lottie` files from your file explorer and drop them onto the drop zone
2. **Browse**: Click the "Browse File" button and select one or multiple Lottie files (hold Cmd/Ctrl for multi-selection)

### Managing Multiple Files

- **File List Sidebar**: All loaded files appear in the left sidebar
- **Click to Preview**: Click any file in the list to preview it
- **Remove File**: Click the "Remove" button to delete the currently previewed file
- **Clear All**: Click the trash icon in the sidebar header to remove all files
- **Error Indication**: Files that failed to load are marked with a warning icon

### Playback Controls

- **Play/Pause Button**: Toggle animation playback
- **Stop Button**: Stop animation and reset to the beginning
- **Speed Slider**: Adjust playback speed (0.25x - 3x)
- **Loop Checkbox**: Enable/disable animation looping

### Keyboard Shortcuts

- `Space` - Play/Pause animation
- `Escape` - Close About modal (or clear animation)
- `Delete` or `Backspace` - Remove current file from list
- `Arrow Up` - Navigate to previous file in list
- `Arrow Down` - Navigate to next file in list
- `Shift + Arrow Up` - Increase speed by 0.25x
- `Shift + Arrow Down` - Decrease speed by 0.25x

### About Section

Click the "About" button in the header to view:
- App version and information
- Developer credits
- List of features
- Technologies used
- License information

## Project Structure

```
LottiePreview/
├── main.js              # Electron main process
├── preload.js           # Preload script for secure IPC
├── index.html           # Main HTML file
├── renderer.js          # Renderer process logic
├── styles.css           # Application styles
├── package.json         # Project configuration
└── README.md           # This file
```

## Technologies Used

- **Electron** - Cross-platform desktop application framework
- **lottie-web** - Library for rendering Lottie animations
- **Node.js** - JavaScript runtime
- **HTML/CSS/JavaScript** - Frontend technologies

## Supported File Formats

- `.json` - Lottie animation files (exported from Adobe After Effects with Bodymovin plugin)
- `.lottie` - DotLottie compressed format (ZIP archive containing animation and assets)

## Troubleshooting

### Animation doesn't load

- Ensure the file is a valid Lottie JSON file
- Check that the JSON contains required Lottie properties (`v`, `layers`, etc.)
- Try opening the JSON file in a text editor to verify it's not corrupted

### App won't start

- Make sure all dependencies are installed: `npm install`
- Check that you have Node.js v16 or higher: `node --version`
- Try deleting `node_modules` and reinstalling: `rm -rf node_modules && npm install`

### Build fails

- Ensure you have the necessary build tools for your platform
- On Windows, you may need to install Windows Build Tools
- On macOS, ensure Xcode Command Line Tools are installed

## Development

### Adding New Features

1. Main process code goes in `main.js`
2. Renderer process code goes in `renderer.js`
3. UI changes go in `index.html` and `styles.css`
4. IPC communication should go through `preload.js`

### Security

This app follows Electron security best practices:
- Context isolation is enabled
- Node integration is disabled in the renderer
- IPC communication is handled through a secure preload script

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Credits

### Developer
**Ferdous Mahmud Akash**
- GitHub: [@ferdous-mahmud](https://github.com/ferdous-mahmud)

### Built With
- [Electron](https://www.electronjs.org/) - Cross-platform desktop framework
- [lottie-web](https://github.com/airbnb/lottie-web) - Animation rendering
- [DotLottie](https://dotlottie.io/) - Compressed Lottie format support
- Lottie format by [Airbnb](https://airbnb.design/lottie/)

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## License

MIT License - © 2024 Ferdous Mahmud Akash

---

Made with ❤️ for the design and animation community

