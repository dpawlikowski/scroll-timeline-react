# Deploying the Live Demo to GitHub Pages

We have prepared a fully automated CI/CD pipeline (`.github/workflows/deploy.yml`) to deploy the `dist-demo` build to GitHub Pages. This allows you to show off the live interactive demo to anyone.

## How to Enable It in 3 Easy Steps

By default, GitHub Pages is disabled on new repositories. You just need to activate the GitHub Actions deployment source.

1. Go to your repository on GitHub: `https://github.com/dpawlikowski/scroll-timeline-react`
2. Click on the **Settings** tab.
3. On the left sidebar, click on **Pages**.
4. Under **Build and deployment**, find the **Source** dropdown and change it from *Deploy from a branch* to **GitHub Actions**.

That's it! 

The next time you push to the `main` branch, GitHub Actions will automatically run the Vite build (`npm run build:demo`) and deploy the static site. Your live demo will be available at:

👉 `https://dpawlikowski.github.io/scroll-timeline-react/`

## Local Preview
If you want to test the production demo locally before pushing:
```bash
npm run build:demo
npm run preview
```
