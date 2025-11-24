# Quick Start Guide

## 🚀 Deploy to GitHub Pages in 3 Steps

### Step 1: Push to GitHub

```bash
# If this is a new repository
git init
git add .
git commit -m "Initial commit with web version"

# Add your GitHub repository (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/LottiePreview.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: Select **GitHub Actions**
4. That's it! The workflow will deploy automatically

### Step 3: Visit Your Site

After 2-3 minutes, your site will be live at:
```
https://YOUR_USERNAME.github.io/LottiePreview/
```

## 🧪 Test Locally First

Before deploying, test on your machine:

```bash
cd web

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node.js
npx serve .
```

Visit: `http://localhost:8000`

## ✅ Checklist

Before deploying, make sure:

- [ ] All files in `/web` folder are committed
- [ ] `.nojekyll` file exists
- [ ] HTML, CSS, and JS files are present
- [ ] Test locally and verify everything works
- [ ] Push to GitHub main branch

## 🐛 Troubleshooting

**Site not loading?**
- Wait 5 minutes after first deployment
- Check Actions tab for deployment status
- Verify Pages is enabled in Settings

**404 errors?**
- Ensure `.nojekyll` file exists
- Check all files are in `/web` folder
- Wait for deployment to complete

**Still stuck?**
- Read [WEB_DEPLOYMENT.md](WEB_DEPLOYMENT.md) for detailed guide
- Check [GitHub Pages docs](https://docs.github.com/pages)

---

Need help? Open an issue in the repository!

