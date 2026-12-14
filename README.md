# Systems Developer Portfolio

A React + Vite portfolio site.

## Run locally

Install [Node.js](https://nodejs.org/) (which includes npm), then:

```bash
npm install
npm run dev
```

Vite prints the local URL, usually <http://localhost:5173>.

## GitHub + Vercel CI/CD

This repo includes a GitHub Actions workflow that builds the site for pull requests into `main` and pushes to `main`. Vercel's GitHub integration handles deployments: branch and pull request changes get preview deployments, and changes merged into the configured production branch (`main`) publish the production site.

1. Create a new, empty repository on GitHub. Do not initialize it with a README or `.gitignore`.
2. From this project directory, connect and push the local repository:

   ```bash
   git init -b main
   git add .
   git commit -m "Build systems developer portfolio"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   If Git was already initialized, skip `git init`. If you already made the first commit, skip `git add` and `git commit`.

3. Sign in to [Vercel](https://vercel.com/) with GitHub, choose **Add New → Project**, import the repository, and deploy. Vercel detects Vite; the usual settings are build command `npm run build` and output directory `dist`.
4. In Vercel project settings, confirm `main` is the **Production Branch**.
5. For practice, create a feature branch, make a change, push it, and open a pull request. Review the GitHub Actions build and Vercel preview URL, then merge to `main` to deploy production.

Vercel's Hobby plan is free for personal projects. See [Vercel's current plan details](https://vercel.com/docs/plans/hobby).

## Portfolio content

The portfolio content is based on Paulo Guevarra's resume. Update work history, projects, skills, and contact details in `src/main.jsx`, along with the page title and description in `index.html`.
