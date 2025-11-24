#!/bin/bash

# Icon Generation Script for Lottie Preview
# This script converts your source icon to macOS (.icns) and Windows (.ico) formats

set -e

echo "🎨 Lottie Preview Icon Generator"
echo "================================"
echo ""

# Check if source icon exists
if [ ! -f "icon.png" ]; then
    echo "❌ Error: icon.png not found!"
    echo ""
    echo "Please provide a 1024x1024 PNG file named 'icon.png' in the project root."
    echo ""
    echo "Quick options:"
    echo "1. Design your own icon"
    echo "2. Use AI to generate one"
    echo "3. Convert create-icon.svg to PNG using online tools:"
    echo "   - https://svgtopng.com/"
    echo "   - https://cloudconvert.com/svg-to-png"
    echo ""
    exit 1
fi

# Create build directory
mkdir -p build

# Check image size
SIZE=$(sips -g pixelWidth icon.png | tail -1 | awk '{print $2}')
if [ "$SIZE" -lt 1024 ]; then
    echo "⚠️  Warning: Icon is smaller than 1024x1024 (current: ${SIZE}x${SIZE})"
    echo "   This may result in lower quality icons."
    echo ""
fi

echo "📦 Generating macOS icon (.icns)..."

# Create iconset directory
rm -rf icon.iconset
mkdir icon.iconset

# Generate all required sizes for macOS
sips -z 16 16     icon.png --out icon.iconset/icon_16x16.png > /dev/null 2>&1
sips -z 32 32     icon.png --out icon.iconset/icon_16x16@2x.png > /dev/null 2>&1
sips -z 32 32     icon.png --out icon.iconset/icon_32x32.png > /dev/null 2>&1
sips -z 64 64     icon.png --out icon.iconset/icon_32x32@2x.png > /dev/null 2>&1
sips -z 128 128   icon.png --out icon.iconset/icon_128x128.png > /dev/null 2>&1
sips -z 256 256   icon.png --out icon.iconset/icon_128x128@2x.png > /dev/null 2>&1
sips -z 256 256   icon.png --out icon.iconset/icon_256x256.png > /dev/null 2>&1
sips -z 512 512   icon.png --out icon.iconset/icon_256x256@2x.png > /dev/null 2>&1
sips -z 512 512   icon.png --out icon.iconset/icon_512x512.png > /dev/null 2>&1
sips -z 1024 1024 icon.png --out icon.iconset/icon_512x512@2x.png > /dev/null 2>&1

# Convert to .icns
iconutil -c icns icon.iconset -o build/icon.icns

# Clean up
rm -rf icon.iconset

ICNS_SIZE=$(du -h build/icon.icns | awk '{print $1}')
echo "✅ macOS icon created: build/icon.icns (${ICNS_SIZE})"
echo ""

# Check if ImageMagick is installed for Windows icon
if command -v convert &> /dev/null; then
    echo "📦 Generating Windows icon (.ico)..."
    convert icon.png -define icon:auto-resize=256,128,64,48,32,16 build/icon.ico
    
    ICO_SIZE=$(du -h build/icon.ico | awk '{print $1}')
    echo "✅ Windows icon created: build/icon.ico (${ICO_SIZE})"
    echo ""
else
    echo "⚠️  ImageMagick not found - Windows icon (.ico) not generated"
    echo ""
    echo "To create Windows icon:"
    echo "1. Install ImageMagick: brew install imagemagick"
    echo "2. Run this script again"
    echo "   OR"
    echo "3. Use online converter: https://iconverticons.com/online/"
    echo ""
fi

echo "✨ Icon generation complete!"
echo ""
echo "Next steps:"
echo "1. Test the app: npm start"
echo "2. Build for distribution: npm run build:mac"
echo "3. Check the icon in Applications folder"
echo ""
echo "Tip: If icon doesn't update, rebuild from scratch:"
echo "  rm -rf dist/ && npm run build:mac"
echo ""

