# Lottie Preview - Web Version

A beautiful, browser-based application for previewing Lottie animations with an intuitive interface and powerful features. This is the web version of the Lottie Preview desktop application, designed to work entirely in your browser without any backend.

## ✨ Features

- 📁 **Multi-file support** - Load and manage multiple Lottie files with an elegant sidebar
- 🎯 **Drag & drop** - Simply drag and drop your .json or .lottie files
- ▶️ **Playback controls** - Play, pause, and stop animations with ease
- ⚡ **Speed adjustment** - Control playback speed from 0.25x to 3x
- 🔁 **Loop toggle** - Enable or disable animation looping
- 📦 **Dual format support** - Works with both .json and .lottie (zipped) files
- 🌐 **100% client-side** - All processing happens in your browser, no data uploaded
- ⌨️ **Keyboard shortcuts** - Efficient navigation and control

## 🚀 Live Demo

Visit the live application: [Your GitHub Pages URL will be here]

## 🎮 How to Use

1. **Load Files**: 
   - Click the "Browse File" button to select one or more Lottie files
   - Or simply drag and drop files onto the drop zone

2. **Preview Animations**:
   - Select a file from the sidebar to preview it
   - Use playback controls to play, pause, or stop the animation
   - Adjust speed using the slider
   - Toggle loop on/off as needed

3. **Manage Files**:
   - Click on files in the sidebar to switch between them
   - Use the "Remove" button to remove the current file
   - Use the trash icon to clear all files at once

### Keyboard Shortcuts

- `Space` - Play/Pause animation
- `↑` / `↓` - Navigate between files
- `Shift + ↑` / `Shift + ↓` - Increase/decrease playback speed
- `Delete` / `Backspace` - Remove current file
- `Esc` - Close modal

## 📦 Deployment to GitHub Pages

### Option 1: Deploy from web folder

1. **Prepare the repository**:
   ```bash
   # If you haven't initialized git yet
   git init
   git add web/*
   git commit -m "Initial web version"
   ```

2. **Create a new repository on GitHub** (if you haven't already)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Navigate to **Settings** > **Pages**
   - Under "Source", select the `main` branch
   - Set the folder to `/web` (if available) or use root and move web contents to root
   - Click **Save**
   - Your site will be published at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### Option 2: Deploy web folder as root

1. **Create a separate branch for GitHub Pages**:
   ```bash
   # Create an orphan branch
   git checkout --orphan gh-pages
   
   # Remove all files from staging
   git rm -rf .
   
   # Copy web files to root
   cp -r web/* .
   
   # Add and commit
   git add .
   git commit -m "Deploy web version to GitHub Pages"
   
   # Push to GitHub
   git push origin gh-pages
   ```

2. **Configure GitHub Pages**:
   - Go to your repository on GitHub
   - Navigate to **Settings** > **Pages**
   - Under "Source", select the `gh-pages` branch
   - Select `/ (root)` as the folder
   - Click **Save**

### Option 3: Use GitHub Actions (Recommended)

1. **Create a workflow file** at `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [ main ]
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4
         
         - name: Setup Pages
           uses: actions/configure-pages@v4
         
         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: './web'
         
         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

2. **Enable GitHub Pages**:
   - Go to **Settings** > **Pages**
   - Under "Source", select **GitHub Actions**
   - Push your changes, and the workflow will automatically deploy

### Custom Domain (Optional)

If you want to use a custom domain:

1. Update the `CNAME` file in the web folder with your domain:
   ```
   lottie-preview.yourdomain.com
   ```

2. Configure your DNS provider to point to GitHub Pages:
   - Add a CNAME record pointing to `YOUR_USERNAME.github.io`

3. In GitHub repository settings, add your custom domain under **Pages** > **Custom domain**

## 🛠 Local Development

To run the application locally:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME/web
   ```

2. **Serve the files**:
   
   Using Python:
   ```bash
   python3 -m http.server 8000
   ```
   
   Using Node.js (with npx):
   ```bash
   npx serve .
   ```
   
   Or use any local web server of your choice

3. **Open in browser**:
   ```
   http://localhost:8000
   ```

## 📁 Project Structure

```
web/
├── index.html      # Main HTML file
├── app.js          # Application logic (pure JavaScript)
├── styles.css      # Styling (glassmorphism design)
├── favicon.png     # App icon
├── .nojekyll       # Tells GitHub Pages to skip Jekyll processing
├── CNAME           # Optional: Custom domain configuration
└── README.md       # This file
```

## 🔧 Dependencies

All dependencies are loaded from CDN:

- **Lottie-web** (5.12.2) - For rendering Lottie animations
- **JSZip** (3.10.1) - For extracting .lottie (zipped) files

No build process or npm install required!

## 🌟 Features Explained

### Supported File Formats

- **.json** - Standard Lottie JSON files
- **.lottie** - DotLottie format (zipped Lottie files)

### Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

The application uses modern JavaScript features like:
- File API
- FileReader API
- Async/Await
- ES6 Modules

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Developer

**Ferdous Mahmud Akash**

- GitHub: [@ferdous-mahmud](https://github.com/ferdous-mahmud)

## 🙏 Acknowledgments

- [Lottie-web](https://github.com/airbnb/lottie-web) by Airbnb
- [JSZip](https://stuk.github.io/jszip/) for ZIP file handling
- [DotLottie](https://dotlottie.io) for the .lottie format specification

## 📸 Screenshots

![Lottie Preview Screenshot](https://via.placeholder.com/800x500.png?text=Add+Your+Screenshot+Here)

*Replace this with an actual screenshot of your application*

## 🐛 Known Issues

- None at the moment!

## 🗺 Roadmap

- [ ] Add animation export functionality
- [ ] Support for TGS (Telegram animated stickers)
- [ ] Frame-by-frame navigation
- [ ] Timeline scrubber
- [ ] Animation info panel (dimensions, frame count, etc.)
- [ ] Dark/Light theme toggle

## 💡 Tips

1. **Large files**: The application handles large animations well, but very complex animations may slow down on lower-end devices.

2. **Multiple files**: You can load dozens of files at once. They're all stored in browser memory, so be mindful of memory usage.

3. **Privacy**: All file processing happens locally in your browser. No files are uploaded to any server.

---

Made with ❤️ for the Lottie community

