# Testing Checklist

Before deploying to GitHub Pages, test these features locally:

## 🧪 Test Locally First

```bash
cd web
python3 -m http.server 8000
# Visit: http://localhost:8000
```

## ✅ Feature Testing Checklist

### File Loading
- [ ] Click "Browse File" button works
- [ ] Can select single .json file
- [ ] Can select multiple .json files
- [ ] Can select .lottie file
- [ ] Can select mix of .json and .lottie files
- [ ] Drag and drop single file works
- [ ] Drag and drop multiple files works
- [ ] Invalid files show error message

### File Management
- [ ] Sidebar appears when files are loaded
- [ ] All loaded files appear in sidebar
- [ ] Can click files to switch between them
- [ ] Current file is highlighted
- [ ] Remove button removes current file
- [ ] Clear all button removes all files
- [ ] Sidebar hides when all files removed

### Animation Preview
- [ ] Animation displays correctly
- [ ] Animation autoplays on load
- [ ] File name displays in header
- [ ] Animation is centered and sized properly

### Playback Controls
- [ ] Play/Pause button toggles correctly
- [ ] Stop button resets animation
- [ ] Speed slider adjusts speed (0.25x - 3x)
- [ ] Speed value updates when sliding
- [ ] Loop checkbox toggles looping
- [ ] Animation respects loop setting

### UI/UX
- [ ] Drop zone highlights on drag over
- [ ] Error messages display and auto-hide
- [ ] About modal opens on button click
- [ ] About modal closes on X button
- [ ] About modal closes when clicking outside
- [ ] Current year shows in copyright
- [ ] All buttons have hover effects
- [ ] Glass morphism effects visible

### Keyboard Shortcuts
- [ ] Space bar plays/pauses
- [ ] Up arrow navigates to previous file
- [ ] Down arrow navigates to next file
- [ ] Shift+Up increases speed
- [ ] Shift+Down decreases speed
- [ ] Delete/Backspace removes current file
- [ ] Escape closes modal

### Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Chrome (if applicable)
- [ ] Mobile Safari (if applicable)

### Performance
- [ ] Large animations (>1MB) load smoothly
- [ ] Multiple files (10+) load without lag
- [ ] Switching files is instant
- [ ] No memory leaks after heavy use
- [ ] Animations play at correct speed

### Error Handling
- [ ] Invalid JSON shows error
- [ ] Corrupted .lottie shows error
- [ ] Empty file shows error
- [ ] Non-Lottie JSON shows error
- [ ] Error messages are clear and helpful

## 🐛 Common Issues to Check

### File Loading Issues
```javascript
// Open browser console (F12) and check for:
- CORS errors (shouldn't happen with local server)
- File reading errors
- JSZip errors (for .lottie files)
```

### Animation Issues
```javascript
// Check console for:
- Lottie parsing errors
- Missing required properties (v, layers)
- CDN loading issues
```

### UI Issues
```css
/* Check that:
- Glassmorphism effects render correctly
- Colors match design
- Responsive layout works
- Buttons are clickable
*/
```

## 🎯 Test Files

Use these test files:
1. **Simple JSON**: Basic Lottie animation
2. **Complex JSON**: Large animation with many layers
3. **.lottie file**: Zipped Lottie file
4. **Invalid file**: To test error handling
5. **Multiple files**: 5-10 files at once

## ✨ Ready to Deploy?

Once all checkboxes are ✅:

1. Commit all changes
2. Push to GitHub
3. Enable GitHub Pages (Settings → Pages → Source: GitHub Actions)
4. Wait 2-3 minutes
5. Visit your live site!

## 📝 Post-Deployment Testing

After deploying, test on the live site:
- [ ] All features work same as local
- [ ] CDN files load correctly
- [ ] No console errors
- [ ] Works on different devices/browsers
- [ ] Share link works correctly

---

**Found a bug?** 
Fix it locally, test again, then redeploy!

