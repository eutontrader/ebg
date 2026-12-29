# CaribbeanExaminationEdge (CEE Hub)

Independent Next.js (App Router) learning platform for **CSEC® Mathematics** and **CSEC® Information Technology**, pre-configured for **zero-edit GitHub Pages** static deployment.

## Uploading to GitHub

1. Unzip this archive.
2. Upload all extracted files and folders (including hidden files/folders like `.gitignore` and `.github/`) to the root of your GitHub repository on the `main` branch.
3. In your repository on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. That's it! GitHub Actions will automatically detect your repository name, configure `basePath` and `assetPrefix`, build `./out`, and deploy the site.

## Local Development

```bash
npm install
npm run dev
```

To test the static build locally:

```bash
npm run build
```
