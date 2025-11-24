# Distribution Guide for Lottie Preview

This guide explains how to share and distribute the Lottie Preview app with colleagues and other users.

## Available Distribution Files

After building, you'll find these files in the `dist/` folder:

### macOS
- **`Lottie Preview-1.1.0-arm64.dmg`** - DMG installer for Apple Silicon Macs (M1/M2/M3)
- **`Lottie Preview-1.1.0-arm64-mac.zip`** - ZIP archive (alternative format)

### Windows (when built)
- **`Lottie Preview Setup 1.1.0.exe`** - Windows installer (NSIS)
- **`Lottie Preview 1.1.0.exe`** - Portable executable (no installation required)

## Distribution Methods

### Option 1: Direct File Sharing (Quick & Easy)

**Best for:** Small teams, quick sharing with colleagues

1. **Upload to cloud storage:**
   - Google Drive
   - Dropbox
   - OneDrive
   - WeTransfer (for large files)

2. **Share the download link** with your colleagues

3. **Provide installation instructions** (see INSTALL.md)

**Pros:**
- Quick and simple
- No setup required
- Works immediately

**Cons:**
- No automatic updates
- Manual version management
- Limited distribution tracking

---

### Option 2: GitHub Releases (Recommended)

**Best for:** Open source projects, wider distribution, version management

#### Step 1: Create a GitHub Repository

```bash
# Initialize git (if not already done)
cd /Users/ferdous/Developmet/LottiePreview
git init
git add .
git commit -m "Initial commit - Lottie Preview v1.1.0"

# Create repository on GitHub, then:
git remote add origin https://github.com/ferdous-mahmud/lottie-preview.git
git branch -M main
git push -u origin main
```

#### Step 2: Create a Release

1. Go to your GitHub repository
2. Click on **"Releases"** → **"Create a new release"**
3. Click **"Choose a tag"** → Type `v1.1.0` → Click **"Create new tag"**
4. Set **Release title:** `Lottie Preview v1.1.0`
5. Add **Release notes:**

```markdown
## 🎉 Lottie Preview v1.1.0

A beautiful desktop app for previewing Lottie animations on macOS and Windows.

### ✨ Features
- Multiple file support with sidebar
- Drag & drop interface
- Playback controls (play, pause, stop)
- Speed control (0.25x - 3x)
- Loop toggle
- Support for .json and .lottie files
- Keyboard shortcuts

### 📦 Downloads

**macOS (Apple Silicon - M1/M2/M3):**
- Download the `.dmg` file below

**Windows:**
- Download the `Setup.exe` file for installation
- Download the portable `.exe` file for no-install use

### 📖 Installation

See [INSTALL.md](INSTALL.md) for detailed installation instructions.

### 🐛 Known Issues
- macOS: May show "unverified developer" warning (see installation guide)
- Windows: May trigger SmartScreen (see installation guide)
```

6. **Attach files:** Drag and drop these files from `dist/` folder:
   - `Lottie Preview-1.1.0-arm64.dmg`
   - `Lottie Preview-1.1.0-arm64-mac.zip`
   - Windows installers (if built)

7. Click **"Publish release"**

#### Step 3: Share the Release URL

Share this URL with your colleagues:
```
https://github.com/ferdous-mahmud/lottie-preview/releases/latest
```

**Pros:**
- Professional distribution
- Version history
- Download statistics
- Easy updates management
- Searchable and discoverable

**Cons:**
- Requires GitHub account
- Public by default (can use private repo)

---

### Option 3: Company Internal Distribution

**Best for:** Enterprise/company use

1. **Upload to internal file server** or shared drive
2. **Create internal documentation** with download links
3. **Use company's software distribution system** (if available)
   - Jamf (macOS)
   - Microsoft Intune
   - Custom MDM solutions

---

### Option 4: Website/Landing Page

**Best for:** Public distribution, marketing

1. **Create a simple website** with:
   - App description and screenshots
   - Download buttons for each platform
   - Installation instructions
   - Contact/support information

2. **Host files on:**
   - GitHub Pages (free)
   - Netlify (free)
   - Your own web server

---

## Building for Additional Platforms

### Build for Windows (from macOS)

```bash
npm run build:win
```

This will create Windows installers in `dist/`.

**Note:** Code signing requires a certificate. Without signing, users will see security warnings.

### Build for Intel Macs

```bash
electron-builder --mac --x64
```

---

## Code Signing (Optional but Recommended)

### Why Sign Your App?

- Removes security warnings
- Builds user trust
- Required for Mac App Store
- Better Windows SmartScreen reputation

### macOS Code Signing

1. **Get an Apple Developer account** ($99/year)
2. **Create certificates** in Apple Developer Portal
3. **Update package.json:**

```json
{
  "build": {
    "mac": {
      "identity": "Developer ID Application: Your Name (TEAM_ID)"
    }
  }
}
```

4. Rebuild the app

### Windows Code Signing

1. **Purchase a code signing certificate**
   - DigiCert
   - Sectigo
   - GoDaddy

2. **Configure electron-builder:**

```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/certificate.pfx",
      "certificatePassword": "password"
    }
  }
}
```

---

## Notarization (macOS)

For public distribution on macOS Catalina+:

1. Sign the app with Developer ID
2. Submit to Apple for notarization
3. Staple the notarization ticket

```bash
# Notarize
xcrun notarytool submit "Lottie Preview-1.1.0-arm64.dmg" \
  --apple-id "your@email.com" \
  --team-id "TEAM_ID" \
  --password "app-specific-password"

# Staple
xcrun stapler staple "Lottie Preview-1.1.0-arm64.dmg"
```

---

## File Size Optimization

Current app size: ~100-150MB (typical for Electron apps)

To reduce size:
- Remove unused Electron modules
- Use electron-builder compression
- Strip debug symbols

---

## License Considerations

Before distributing:
1. **Choose a license** (MIT recommended for this project)
2. **Add LICENSE file** to repository
3. **Include licenses** for dependencies (lottie-web, etc.)

---

## Support and Updates

### Provide Support Channels

- GitHub Issues (for bug reports)
- Email support
- Documentation wiki

### Version Updates

When releasing updates:
1. Update version in `package.json`
2. Build new releases
3. Create new GitHub release
4. Notify users via email/announcement

---

## Quick Start Checklist

- [ ] Build for all target platforms
- [ ] Test installers on clean machines
- [ ] Create installation guide (INSTALL.md)
- [ ] Choose distribution method
- [ ] Upload files to chosen platform
- [ ] Write release notes
- [ ] Share download link with colleagues
- [ ] Collect feedback

---

## Need Help?

- Check [README.md](README.md) for development info
- See [INSTALL.md](INSTALL.md) for installation instructions
- Submit issues on GitHub

