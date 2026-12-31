# S.M. Chathumini Samarakoon — Geospatial Scientist Portfolio

A fast, static, responsive portfolio site built with plain HTML, CSS, and JavaScript (ready for **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**).

## Optional Files to Drop Into `assets/`

1. **CV PDF** — Save your CV PDF as:
   ```
   assets/S_M_Chathumini_Samarakoon_CV.pdf
   ```
   The **Download CV** button in the hero automatically downloads it once the file is present.

2. **Profile Headshot** — Save your photo as:
   ```
   assets/profile.jpg
   ```
   Then in `index.html`, replace the `.profile-avatar` div inside the About section with:
   ```html
   <img class="profile-photo" src="assets/profile.jpg" alt="S.M. Chathumini Samarakoon" />
   ```

## Local Preview

Open `index.html` in your browser, or run a lightweight local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish a Free Public Link on GitHub Pages

1. Create a public repository on GitHub (e.g., `chathumini-portfolio`).
2. Push all files from this folder (`index.html`, `styles.css`, `script.js`, `assets/`) to the `main` branch.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. Within a minute or two, your site will be live at:
   ```
   https://<your-github-username>.github.io/<repo-name>/
   ```
