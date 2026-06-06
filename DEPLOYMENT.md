# HiAnime Deployment Guide for Hostinger

## ✅ DEPLOYMENT READY - No Installation Needed!

This is a **fully standalone** anime streaming website that works directly with the AniKotoAPI. No backend setup required!

## Quick Start - Hostinger Deployment

### Step 1: Upload Files to Hostinger

1. **Log in to Hostinger Control Panel**
   - Go to https://www.hostinger.com and access your account
   - Navigate to **File Manager** or use **FTP/SFTP**

2. **Upload All Files**
   - Download all files from this repository
   - Connect via FTP/SFTP or use Hostinger's File Manager
   - Upload the following files to your `public_html` folder:
     ```
     index.html
     styles.css
     app.js
     404.html
     ```

3. **Set Permissions**
   - Right-click on folders → Properties
   - Set permissions to 755 for folders
   - Set permissions to 644 for files

### Step 2: Configure 404 Error Page (Optional)

1. Go to **Domains** in Hostinger
2. Click on your domain → **Manage**
3. Go to **Error Pages**
4. Upload `404.html` for 404 errors

### Step 3: Access Your Website

Your website will be live at: `https://yourdomain.com`

## Features

✨ **Fully Functional Anime Streaming Site**
- 🔍 Search thousands of anime
- 🎬 Watch episodes with built-in player
- ⭐ Trending and recent anime sections
- 📚 Bookmark your watchlist (saved locally)
- 📱 Fully responsive design
- ⚡ Fast loading and smooth animations
- 🎨 Modern dark theme UI

## How It Works

### Frontend Only
- **No backend server needed**
- **No database required**
- **No installation or dependencies**
- All files are static HTML, CSS, and JavaScript

### API Integration
- Uses **AniKotoAPI** for anime data
- Real-time streaming links
- Automatic episode discovery
- Rating and metadata

### Data Storage
- Watchlist saved in browser localStorage
- No account needed
- Data persists across sessions

## File Structure

```
├── index.html          # Main website structure
├── styles.css          # All styling (responsive, dark theme)
├── app.js              # All functionality and API integration
├── 404.html            # Error page
└── DEPLOYMENT.md       # This file
```

## Browser Compatibility

✅ Chrome/Chromium (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers

## Troubleshooting

### Videos Not Playing
- Check browser console (F12) for errors
- Verify internet connection
- Try different anime/episode
- Some providers may have regional restrictions

### Search Not Working
- Ensure API (anikotoapi.site) is accessible
- Check browser console for API errors
- Try again after a few seconds

### Styling Issues
- Clear browser cache (Ctrl+Shift+Del)
- Try incognito/private mode
- Check if CSS file loaded correctly in DevTools

### Mobile Menu Not Working
- Check browser console
- Ensure JavaScript is enabled
- Try different browser

## Performance Tips

1. **Enable Gzip Compression**
   - Go to Hostinger Control Panel
   - Find Apache Modules or Gzip settings
   - Enable compression

2. **Enable Browser Caching**
   - Set cache headers for static files
   - Files cache for 30 days

3. **Use CDN (Optional)**
   - Hostinger provides free Cloudflare integration
   - Speeds up content delivery

## Customization

### Change Colors
Edit `styles.css` - Look for CSS variables at the top:
```css
:root {
    --primary-color: #FF6348;      /* Main red color */
    --secondary-color: #1A1A2E;    /* Dark background */
    --accent-color: #FFD700;       /* Gold color */
    /* ... more colors ... */
}
```

### Add Your Logo
Replace in `index.html`:
```html
<i class="fas fa-play-circle"></i>
```
With your own image or change the icon from Font Awesome

### Change Site Title
Edit in `index.html` and `styles.css`:
- Replace "HiAnime" with your site name
- Update footer text

## API Documentation

### AniKotoAPI Endpoints Used

```
GET  /api/search?query=<search>&page=<page>
GET  /api/trending
GET  /api/recent
GET  /api/anime/:id
GET  /api/episodes/:id
GET  /api/episode/:animeId/:episodeId
```

**Base URL:** https://anikotoapi.site/api

No API key required!

## Legal & License

- This project uses publicly available APIs
- Streaming content is provided by third-party providers
- Always comply with local laws and regulations
- Respect copyright and intellectual property rights

## Support & Issues

For issues:
1. Check browser console (F12 → Console tab)
2. Review error messages
3. Check internet connection
4. Try different browser
5. Contact hosting support if files won't upload

## Next Steps

1. ✅ Upload files to Hostinger
2. ✅ Test website on your domain
3. ✅ Configure error pages (optional)
4. ✅ Enable compression (optional)
5. ✅ Share with users!

## Features You Can Add Later

- User accounts with authentication
- Comments and ratings
- Social sharing
- Dark/Light theme toggle
- Multiple languages
- Anime recommendations
- Watch history tracking
- Advanced search filters

## Final Checklist

- [ ] All files uploaded to public_html
- [ ] Files have correct permissions (755 for folders, 644 for files)
- [ ] Website accessible at your domain
- [ ] Videos play correctly
- [ ] Search functionality works
- [ ] Mobile menu works
- [ ] No console errors (F12)
- [ ] Watchlist saves properly

---

**Congratulations! Your anime streaming website is live!** 🎉

For more help, contact Hostinger support or check the official documentation.
