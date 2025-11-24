# Web Deployment Guide

This guide will help you deploy the web version of Lottie Preview to GitHub Pages.

## Quick Start

The fastest way to deploy is using GitHub Actions:

### Step 1: Push to GitHub

```bash
# Initialize git if you haven't already
git init

# Add all files
git add .

# Commit
git commit -m "Add web version for GitHub Pages"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/LottiePreview.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** > **Pages**
3. Under "Build and deployment":
   - Source: Select **GitHub Actions**
4. The workflow will automatically deploy your site

That's it! Your site will be available at:
```
https://YOUR_USERNAME.github.io/LottiePreview/
```

## Alternative: Manual Deployment

If you prefer not to use GitHub Actions:

### Option A: Deploy from /web folder

1. Push your code to GitHub
2. Go to **Settings** > **Pages**
3. Under "Source": 
   - Branch: `main`
   - Folder: `/web` (if GitHub supports it)
   - Click **Save**

### Option B: Create gh-pages branch

```bash
# Create a new orphan branch
git checkout --orphan gh-pages

# Remove everything
git rm -rf .

# Copy web files to root
cp -r web/* .
rm -rf web

# Add and commit
git add .
git commit -m "Deploy to GitHub Pages"

# Push
git push origin gh-pages

# Switch back to main
git checkout main
```

Then in GitHub Settings > Pages:
- Source: `gh-pages` branch
- Folder: `/ (root)`

## Custom Domain

To use a custom domain:

1. Edit `web/CNAME` and add your domain:
   ```
   lottie-preview.yourdomain.com
   ```

2. In your DNS provider, add a CNAME record:
   ```
   Type: CNAME
   Name: lottie-preview
   Value: YOUR_USERNAME.github.io
   ```

3. In GitHub repository settings:
   - Go to **Settings** > **Pages**
   - Enter your custom domain
   - Wait for DNS check to complete (may take a few minutes)
   - Enable "Enforce HTTPS"

## Testing Locally

Before deploying, test locally:

```bash
cd web

# Using Python
python3 -m http.server 8000

# Or using Node.js
npx serve .

# Or using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## Troubleshooting

### Site not loading?

1. Check that GitHub Actions workflow completed successfully
2. Make sure GitHub Pages is enabled in Settings
3. Wait a few minutes - deployment can take 2-5 minutes
4. Check the Actions tab for any errors

### Files not found (404)?

1. Verify `.nojekyll` file exists in the web folder
2. Check file paths in HTML are relative (not absolute)
3. Ensure all files are committed and pushed

### Styles or scripts not loading?

1. Check browser console for errors
2. Verify CDN links are accessible
3. Clear browser cache and hard reload (Ctrl+Shift+R)

## Files Required for Deployment

Make sure these files are in your `web/` folder:

- ✅ `index.html` - Main HTML file
- ✅ `app.js` - JavaScript application logic
- ✅ `styles.css` - Stylesheets
- ✅ `favicon.png` - Site icon
- ✅ `.nojekyll` - Prevents Jekyll processing
- ✅ `README.md` - Documentation
- ⚠️ `CNAME` - Only if using custom domain (optional)

## Next Steps

After deployment:

1. ✅ Test your live site thoroughly
2. ✅ Add the live URL to your repository description
3. ✅ Update README.md with your actual GitHub Pages URL
4. ✅ Share your site!

## Support

If you encounter issues:

1. Check the [GitHub Pages documentation](https://docs.github.com/pages)
2. Review the [Actions tab](https://github.com/YOUR_USERNAME/LottiePreview/actions) for errors
3. Open an issue in the repository

---

Happy deploying! 🚀

