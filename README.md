# Pavan Parmar Portfolio

A responsive, dark-theme personal portfolio built with HTML5, CSS3, JavaScript and Bootstrap 5.

## Pages

- `index.html` - home and introduction
- `about.html` - biography, education, experience and skills
- `projects.html` - project cards and certifications
- `contact.html` - contact details and validated contact form

## Run locally

Open `index.html` directly in a browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configure personal details

Edit the `portfolioConfig` object in `js/script.js`:

```js
const portfolioConfig = {
  email: "your-email@example.com",
  phone: "+91...",
  linkedin: "https://www.linkedin.com/in/your-profile/"
};
```

Replace `images/profile.svg` with `images/profile.jpg` if desired, and update image references in the HTML pages.
Add projects and certificates directly in `projects.html`. Replace the editable project card with verified project information.

The contact form opens the visitor's email application because this project is entirely static. No message is stored by the website.

## Create the GitHub repository

1. Create a public repository named `pavan-portfolio` on GitHub.
2. Initialize and publish this project from the project folder:

```bash
git init
git branch -M main
git add .
git commit -m "Initial portfolio website"
git remote add origin https://github.com/pavanparmar12/pavan-portfolio.git
git push -u origin main
```

Replace the repository URL if the repository name or account differs.

## Deploy with GitHub Pages

1. Open the repository on GitHub.
2. Select **Settings**.
3. Select **Pages** from the sidebar.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` as the branch and `/ (root)` as the folder.
6. Save and wait for deployment.

The site will normally be published at:

`https://pavanparmar12.github.io/pavan-portfolio/`

## Update the website

```bash
git add .
git commit -m "Update portfolio"
git push
```
