# Portfolio: Mandara K N

An interactive 3D portfolio built with React, Vite, Material UI, Emotion and Three.js. A particle field changes shape for each section (shapes are in `src/components/particleShapes.js`), with an intro screen and optional sound. Navigation uses in-page anchors, so React Router is not needed.

## 1. Install dependencies

Install [Node.js](https://nodejs.org) 22 LTS (20.19+ also works). Then, in the `portfolio` folder:

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Open the address printed in the terminal (usually http://localhost:5173). Press `Ctrl + C` to stop.

The contact form validates locally, but it can only **send** on the deployed Netlify site. Locally it shows the "not sent" message.

## 3. Replace the photo and resume

| What | Replace this file | Notes |
| --- | --- | --- |
| Photo | `public/images/profile.jpg` | Keep the name. A head-and-shoulders photo on a white background, about 600 x 500 or larger, suits the round frame. |
| Resume | `public/resume.pdf` | Keep the name. The downloaded file name is `resumeFileName` in the data file. |

If a different photo looks off-centre in the round frame, adjust `objectPosition` in `src/sections/Hero.jsx`.

**Note:** the current `resume.pdf` includes your phone number, and anyone who visits the site can download it. To avoid that, replace it with a copy that leaves the number out.

## 4. Update content

Edit `src/data/portfolioData.js`. It holds your profile, links, SEO text, skills, projects, experience, education, certifications and achievements.

- Set a `github`, `demo` or social link to `''` to hide it.
- Add a project, job or certificate by copying an existing entry.
- After your first deploy, set `seo.siteUrl` to your live address. This adds the canonical link and social preview image.
- The one-line intro above the projects is in `src/sections/Projects.jsx`.

Colours and fonts are in `src/theme/theme.js`.

If you rename or add a contact form field, change it in **both** `src/components/ContactForm.jsx` and the hidden form in `index.html`.

## 5. Build for production

```bash
npm run build
npm run preview
```

The finished site is in `dist/`.

## 6. Deploy to Netlify through GitHub

1. Create an empty repository on GitHub, for example `portfolio`.
2. In the `portfolio` folder:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/mandarakn73/portfolio.git
   git push -u origin main
   ```

3. In [Netlify](https://app.netlify.com), choose **Add new project > Import an existing project > GitHub** and pick the repository.
4. The settings come from `netlify.toml` (build command `npm run build`, publish directory `dist`). Click **Deploy**.
5. Turn on the contact form (see below).

Every later `git push` redeploys the site.

## 7. Deploy with Netlify Drop

1. Run `npm run build`.
2. Sign in to Netlify and open https://app.netlify.com/drop.
3. Drag the **`dist` folder** (not the whole project) onto the page.
4. Turn on the contact form (see below), then drag `dist` onto the site's **Deploys** page again.

To update later, rebuild and drag `dist` onto the **Deploys** page. The headers in `netlify.toml` apply to Git deploys, not to Drop.

## Turn on the contact form (required once)

1. In your Netlify project, open **Forms** and select **Enable form detection**.
2. **Redeploy** (GitHub: **Deploys > Trigger deploy**; Drop: upload `dist` again). Detection only happens during a deploy.
3. Send a test message from the live site. It should appear under **Forms > contact**.
4. To receive emails, add a form submission email notification in the project's notification settings.

## Structure

```
public/        photo, resume, favicon
src/
  components/  reusable UI (navbar, footer, cards, timeline, form)
  sections/    one file per page section
  data/        portfolioData.js
  theme/       theme.js
```
