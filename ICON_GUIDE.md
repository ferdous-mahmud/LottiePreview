# App Icon Setup Guide

Complete guide to adding custom icons to your Lottie Preview app.

---

## 📋 Icon Requirements

### macOS (.icns)
- **Format**: Apple Icon Image format (.icns)
- **Sizes needed**: 16x16, 32x32, 64x64, 128x128, 256x256, 512x512, 1024x1024
- **File**: `build/icon.icns`

### Windows (.ico)
- **Format**: Windows Icon format (.ico)
- **Sizes needed**: 16x16, 24x24, 32x32, 48x48, 64x64, 128x128, 256x256
- **File**: `build/icon.ico`

### Source Image
- **Size**: 1024×1024 pixels (minimum)
- **Format**: PNG with transparent background
- **Color**: High contrast, works on both light and dark backgrounds

---

## 🎨 Step 1: Design Your Icon

### Option A: Use Design Tools

**Figma/Sketch/Adobe Illustrator:**
1. Create 1024×1024 artboard
2. Design your icon (centered, with padding)
3. Export as PNG with transparency

**Recommended Design:**
```
- Background: Gradient (blue to purple)
- Symbol: Film/play button + code brackets
- Style: Modern, rounded corners
- Padding: Leave 10% margin on all sides
```

### Option B: Use Online Icon Generators

**Quick Icon Tools:**
- [IconKitchen](https://icon.kitchen/) - Free, easy to use
- [AppIcon.co](https://appicon.co/) - Generate all sizes
- [MakeAppIcon](https://makeappicon.com/) - All platforms

### Option C: AI Generation

Use AI tools to generate:
```
Prompt: "Modern app icon for animation preview software, 
gradient blue to purple background, play button with JSON 
brackets, minimal design, rounded square, 1024x1024"
```

- DALL-E
- Midjourney
- Stable Diffusion

---

## 🛠️ Step 2: Convert to Icon Formats

### Method 1: Using Online Tools (Easiest)

**Recommended: [iConvert Icons](https://iconverticons.com/online/)**

1. Visit https://iconverticons.com/online/
2. Upload your 1024x1024 PNG
3. Select "ICNS for macOS"
4. Download `icon.icns`
5. Repeat for "ICO for Windows"
6. Download `icon.ico`
7. Place both files in your `build/` folder

**Alternative: [CloudConvert](https://cloudconvert.com/)**
- Supports batch conversion
- High quality output

---

### Method 2: Using Command Line (macOS)

#### Create .icns (macOS Icon)

```bash
cd /Users/ferdous/Developmet/LottiePreview

# Create iconset folder
mkdir icon.iconset

# Assuming you have icon.png (1024x1024) in the project root
# Generate all required sizes
sips -z 16 16     icon.png --out icon.iconset/icon_16x16.png
sips -z 32 32     icon.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32     icon.png --out icon.iconset/icon_32x32.png
sips -z 64 64     icon.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128   icon.png --out icon.iconset/icon_128x128.png
sips -z 256 256   icon.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256   icon.png --out icon.iconset/icon_256x256.png
sips -z 512 512   icon.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512   icon.png --out icon.iconset/icon_512x512.png
sips -z 1024 1024 icon.png --out icon.iconset/icon_512x512@2x.png

# Convert to .icns
iconutil -c icns icon.iconset -o build/icon.icns

# Clean up
rm -rf icon.iconset
```

#### Create .ico (Windows Icon)

**Install ImageMagick first:**
```bash
brew install imagemagick
```

**Convert:**
```bash
# From your 1024x1024 PNG
convert icon.png -define icon:auto-resize=256,128,64,48,32,16 build/icon.ico
```

---

### Method 3: Using npm Package (Cross-platform)

**Install icon generator:**
```bash
npm install --save-dev electron-icon-builder
```

**Create script in package.json:**
```json
{
  "scripts": {
    "icon": "electron-icon-builder --input=./icon.png --output=./build --flatten"
  }
}
```

**Run:**
```bash
npm run icon
```

---

## 📦 Step 3: Update package.json

Your `package.json` should already have the icon paths configured:

```json
{
  "build": {
    "appId": "com.lottiepreview.app",
    "productName": "Lottie Preview",
    "mac": {
      "category": "public.app-category.graphics-design",
      "target": ["dmg", "zip"],
      "icon": "build/icon.icns"
    },
    "win": {
      "target": ["nsis", "portable"],
      "icon": "build/icon.ico"
    }
  }
}
```

✅ This is already set up in your project!

---

## 🚀 Step 4: Build and Test

### Test in Development

```bash
# The app will use the icon when you run
npm start
```

### Build for Distribution

```bash
# Build for macOS
npm run build:mac

# Build for Windows (if on Mac, requires Wine)
npm run build:win
```

**Check your icons:**
- macOS: Check the DMG and installed app in Applications
- Windows: Check the installer and installed .exe

---

## 🎨 Quick Icon Creation (If You Need Help)

### Temporary Solution: Use Text-Based Icon

While designing, use this simple approach:

**Create a simple SVG → PNG:**

1. Visit [SVG to PNG Converter](https://svgtopng.com/)
2. Use this SVG code:

```svg
<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6C5DD3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#00D4FF;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Rounded square background -->
  <rect width="1024" height="1024" rx="180" fill="url(#grad)"/>
  
  <!-- Play button -->
  <polygon points="400,312 400,712 700,512" fill="white" opacity="0.9"/>
  
  <!-- JSON brackets -->
  <text x="200" y="900" font-family="SF Pro Display, Arial" font-size="200" 
        font-weight="bold" fill="white" opacity="0.8">{</text>
  <text x="780" y="900" font-family="SF Pro Display, Arial" font-size="200" 
        font-weight="bold" fill="white" opacity="0.8">}</text>
</svg>
```

3. Convert to PNG at 1024x1024
4. Use online tools to create .icns and .ico

---

## 📁 File Structure

After setup, your project should look like:

```
LottiePreview/
├── build/
│   ├── icon.icns       # macOS icon
│   └── icon.ico        # Windows icon
├── icon.png            # Source (optional, for regeneration)
├── package.json        # Already configured
└── ...
```

---

## ✅ Checklist

- [ ] Create or find 1024×1024 PNG icon
- [ ] Convert to .icns (macOS)
- [ ] Convert to .ico (Windows)
- [ ] Place files in `build/` folder
- [ ] Verify package.json has correct paths
- [ ] Test with `npm start`
- [ ] Build app with `npm run build:mac`
- [ ] Check icon appears in Finder/Applications
- [ ] (Optional) Build for Windows and verify

---

## 🆘 Troubleshooting

### Icon Not Showing

**macOS:**
```bash
# Clear icon cache
sudo rm -rf /Library/Caches/com.apple.iconservices.store
killall Finder
killall Dock
```

**Rebuild the app:**
```bash
rm -rf dist/
npm run build:mac
```

### Wrong Icon Size

- Make sure source image is at least 1024×1024
- Regenerate icon files
- Check file sizes (icns should be ~500KB, ico ~100KB)

### Icon Pixelated

- Use vector graphics (SVG) as source
- Ensure high DPI export (2x or 3x)
- Don't upscale small images

---

## 🎯 Pro Tips

1. **Design for Small Sizes**: Test how your icon looks at 16×16 and 32×32
2. **Use Padding**: Leave 10% margin around the icon
3. **High Contrast**: Works on both light and dark backgrounds
4. **Consistent Branding**: Match your app's color scheme
5. **Test Everywhere**: Check icon in Finder, Dock, Spotlight, Alt-Tab

---

## 🔗 Useful Resources

- [Apple Human Interface Guidelines - App Icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [macOS Icon Template](https://applypixels.com/resource/macos-icon-template)
- [Windows Icon Guidelines](https://learn.microsoft.com/en-us/windows/apps/design/style/iconography/app-icon-design)

---

## Need Help?

If you need a custom icon designed:
1. Hire on Fiverr ($5-50)
2. Use AI generation tools
3. Ask a designer friend
4. Use the temporary SVG solution above

Good luck! 🎨✨

