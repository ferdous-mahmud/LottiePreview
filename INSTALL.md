# Installation Guide - Lottie Preview

Simple instructions for installing Lottie Preview on your computer.

---

## macOS Installation

### Download

Download the appropriate file for your Mac:
- **Apple Silicon (M1/M2/M3):** `Lottie Preview-1.1.0-arm64.dmg`
- **Intel Mac:** `Lottie Preview-1.1.0-x64.dmg` (if available)

### Install from DMG

1. **Open the downloaded DMG file**
   - Double-click `Lottie Preview-1.1.0-arm64.dmg`

2. **Drag the app to Applications**
   - A window will open showing "Lottie Preview" and "Applications" folder
   - Drag "Lottie Preview" icon to the "Applications" folder

3. **Launch the app**
   - Open Applications folder
   - Double-click "Lottie Preview"

### ⚠️ "Unidentified Developer" Warning

If you see a warning about an unidentified developer:

**First time opening:**
1. Right-click (or Control+click) on "Lottie Preview" app
2. Select **"Open"** from the menu
3. Click **"Open"** in the dialog that appears
4. The app will open and remember this permission

**Alternative method:**
1. Go to **System Settings** → **Privacy & Security**
2. Scroll down to find "Lottie Preview was blocked"
3. Click **"Open Anyway"**

**Why this happens:**
The app is not notarized by Apple (requires paid developer account). The app is safe to use.

### Install from ZIP

If you downloaded the `.zip` file:

1. **Extract the ZIP**
   - Double-click the `.zip` file to extract

2. **Move to Applications**
   - Drag "Lottie Preview.app" to your Applications folder

3. **Follow the same "Open" steps above** to bypass the security warning

### Uninstall (macOS)

1. Open Applications folder
2. Drag "Lottie Preview" to Trash
3. Empty Trash

---

## Windows Installation

### Download

Choose your preferred installation method:
- **`Lottie Preview Setup 1.1.0.exe`** - Standard installer (recommended)
- **`Lottie Preview 1.1.0.exe`** - Portable version (no installation)

### Install with Installer

1. **Run the installer**
   - Double-click `Lottie Preview Setup 1.1.0.exe`

2. **Windows SmartScreen warning** (may appear)
   - Click **"More info"**
   - Click **"Run anyway"**

3. **Follow installation wizard**
   - Accept the license agreement
   - Choose installation location (default recommended)
   - Click "Install"

4. **Launch the app**
   - Installer will create desktop shortcut and Start Menu entry
   - Double-click to open

### Use Portable Version

No installation required:

1. **Download** `Lottie Preview 1.1.0.exe`
2. **Move to desired location** (e.g., Desktop, Documents)
3. **Double-click to run**
4. **Create shortcut** (optional):
   - Right-click the exe → Send to → Desktop (create shortcut)

### ⚠️ Windows SmartScreen Warning

If Windows Defender SmartScreen appears:

**What it shows:**
"Windows protected your PC" or "Unknown publisher"

**How to proceed:**
1. Click **"More info"**
2. Click **"Run anyway"**

**Why this happens:**
The app doesn't have a paid code signing certificate. The app is safe to use.

**Note:** Some antivirus software may also flag unsigned apps. Add an exception if needed.

### Uninstall (Windows)

**If installed with installer:**
1. Go to **Settings** → **Apps** → **Installed apps**
2. Find "Lottie Preview"
3. Click three dots → **Uninstall**

**If using portable version:**
1. Simply delete the `.exe` file

---

## System Requirements

### macOS
- **OS Version:** macOS 10.13 (High Sierra) or later
- **Architecture:** Apple Silicon (M1/M2/M3) or Intel
- **RAM:** 4GB minimum, 8GB recommended
- **Disk Space:** 200MB

### Windows
- **OS Version:** Windows 10 or later (Windows 11 supported)
- **Architecture:** 64-bit
- **RAM:** 4GB minimum, 8GB recommended
- **Disk Space:** 200MB

---

## Quick Start Guide

After installation:

### 1. Launch the App
- Open "Lottie Preview" from Applications (Mac) or Start Menu (Windows)

### 2. Load Lottie Files
- **Drag & Drop:** Drag `.json` or `.lottie` files onto the window
- **Browse:** Click "Browse File" button to select files

### 3. Preview Animations
- Multiple files will appear in the left sidebar
- Click any file to preview it
- Use playback controls to play/pause/stop

### 4. Keyboard Shortcuts
- `Space` - Play/Pause
- `↑/↓` - Navigate between files
- `Delete` - Remove current file
- `Shift + ↑/↓` - Adjust playback speed

---

## Troubleshooting

### App Won't Open (macOS)

**Problem:** Double-clicking does nothing

**Solution:**
- Right-click → Open (first time only)
- Check System Settings → Privacy & Security

**Problem:** "App is damaged and can't be opened"

**Solution:**
```bash
# Open Terminal and run:
xattr -cr "/Applications/Lottie Preview.app"
```

### App Won't Run (Windows)

**Problem:** Antivirus blocks the app

**Solution:**
- Add exception in your antivirus software
- Temporarily disable antivirus during installation

**Problem:** Missing DLL errors

**Solution:**
- Install Visual C++ Redistributable
- Download from Microsoft website

### Animation Won't Load

**Problem:** "Failed to load animation" error

**Solutions:**
- Ensure file is valid Lottie JSON format
- Try opening the JSON in a text editor to verify it's not corrupted
- Check file is exported correctly from After Effects

**Problem:** .lottie file shows error

**Solutions:**
- Ensure file is a valid DotLottie format
- Try extracting and using the JSON directly
- Re-export from source

### Performance Issues

**Problem:** Animation is laggy

**Solutions:**
- Close other applications
- Reduce playback speed
- Try simpler animations first
- Ensure you have sufficient RAM

---

## Updating the App

### Check for Updates
- Visit the download page or GitHub releases
- Download the latest version
- Install over the old version (macOS: drag to Applications)
- Windows: Run new installer

### Beta Versions
- Check GitHub releases for pre-release versions
- Beta versions may have new features but could be unstable

---

## Getting Help

### Documentation
- See [README.md](README.md) for full feature list
- Check [DISTRIBUTION.md](DISTRIBUTION.md) for sharing info

### Report Issues
- GitHub Issues: [your-repo-url]/issues
- Email: [your-email]

### Feature Requests
- Submit via GitHub Issues
- Tag with "enhancement"

---

## Privacy & Security

### What Data Does the App Collect?
**None.** The app:
- Runs entirely offline
- Doesn't send any data to servers
- Doesn't collect analytics
- Only reads files you explicitly open

### Permissions
**macOS:**
- File system access (to read Lottie files you select)

**Windows:**
- File system access (to read Lottie files you select)

---

## License

This software is released under the MIT License. See LICENSE file for details.

---

## Credits

- Built with [Electron](https://electronjs.org)
- Powered by [lottie-web](https://github.com/airbnb/lottie-web)
- Supports [DotLottie](https://dotlottie.io) format

---

**Enjoy previewing your Lottie animations! 🎨✨**

