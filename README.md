# SAKSHI ❤️ — A Little Universe of Love

A cinematic sister appreciation website made with **HTML5, CSS3, and vanilla JavaScript**. No build tools, backend, login, password, API, or Node.js required.

## Project files

```text
sakshi-sister-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── music.mp3   (optional; add your own audio file)
```

## Run on Windows

1. Extract the ZIP file.
2. Open the `sakshi-sister-website` folder.
3. Double-click `index.html` to open it in your browser.

If you prefer CMD:

```bat
cd /d "%USERPROFILE%\Downloads\sakshi-sister-website"
start index.html
```

Change the path if you extracted the folder somewhere else.

### Optional local server (Python already installed)

Open CMD in the project folder and run:

```bat
py -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Stop the server with `Ctrl+C`.

## Optional music

Place an audio file you own or have permission to use at `assets/music.mp3`. The website does not autoplay audio. If the file is missing, all other features still work.

## Publish with GitHub Pages

1. Sign in at https://github.com and create a new repository, for example `sakshi-sister-website`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder (if it contains your optional music file). Keep the files at the repository root; do not upload only the outer folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish. The public URL will be shown in the Pages settings. It normally follows `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/`; replace both parts with your actual details.
7. To update the site, edit and upload the changed files to the same locations. GitHub Pages will rebuild the site automatically.

## Troubleshooting

- **Styles are missing:** make sure `style.css` is next to `index.html` and named exactly `style.css`.
- **Buttons do nothing:** make sure `script.js` is next to `index.html`; refresh the page.
- **Music does not play:** add your own file named `music.mp3` inside `assets`. Music only starts after pressing the music button.
- **GitHub Pages shows a 404:** confirm Pages is set to `main` and `/(root)`, and that `index.html` is at the repository root.
- **Fonts look different offline:** the site uses system fallbacks if the optional Google Fonts connection is unavailable.
- **Motion feels too strong:** enable your device's reduced-motion accessibility setting; the site respects `prefers-reduced-motion`.

## Accessibility and privacy

- Keyboard focus indicators and accessible button labels are included.
- The page respects reduced-motion settings.
- No analytics, tracking, login, database, or backend are included.
- The starfield is drawn on one canvas for better performance.
