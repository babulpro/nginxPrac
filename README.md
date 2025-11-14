# Express Simple

A tiny Express project that serves a small, responsive image gallery using the images in the `images/` folder.

Quick start (PowerShell):

```powershell
Set-Location -Path "F:\allPrac\NginxPractice"
npm install
npm start
# then open the gallery in a browser:
Start-Process "http://localhost:3000/"
```

Or test with PowerShell/curl:

```powershell
Invoke-RestMethod -Uri http://localhost:3000/
# or
curl http://localhost:3000/
```

Notes:
- Place your images (e.g. `1.jpeg`, `2.jpeg`, `3.jpeg`, `4.jpeg`) in the `images/` directory. They are served at `/images/<name>` and used by the gallery page.
- The static site is in `public/` (HTML/CSS). Edit `public/index.html` and `public/styles.css` to customize the look.
