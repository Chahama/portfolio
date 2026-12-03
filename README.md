# Mohamed Amine Chahem: portfolio

Personal portfolio of Mohamed Amine Chahem, a Software Engineering & Artificial Intelligence
student at TEK-UP University looking for an end-of-studies internship (PFE). It presents his
profile, internships, projects and skills, and includes a working contact form. It's built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui and Framer Motion, has light and
dark themes, and is deployed on Vercel.

**Live:** https://portfolio-eight-gamma-j6glr40e5s.vercel.app

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site runs without environment variables; only the contact
form needs them to send email.

Useful scripts: `npm run build` (production build), `npm run start` (serve the build),
`npm run lint`, `npm run typecheck`, `npm run format`, and `npm run check` (typecheck + lint +
format check).

## Environment variables

Copy `.env.example` to `.env.local` for local development. In production, set them in Vercel.

| Variable               | Required                 | What it is                                                                                                                                                                                              |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | For the form             | API key from [Resend](https://resend.com). Sign up (free plan), then go to **API Keys → Create API Key** at https://resend.com/api-keys. It starts with `re_`.                                          |
| `CONTACT_TO_EMAIL`     | For the form             | Where messages are delivered. Until you verify a domain in Resend, this **must be the email you signed up to Resend with**.                                                                             |
| `NEXT_PUBLIC_SITE_URL` | Only for a custom domain | Public URL without a trailing slash. Overrides `siteUrl` in `src/content/profile.ts` (currently the Vercel URL), which is used for canonical URLs, Open Graph metadata, `sitemap.xml` and `robots.txt`. |

Without the Resend variables, the form tells visitors it isn't set up yet and shows your email
address instead. The form is limited to 3 messages per visitor every 10 minutes and has a
hidden spam trap.

## Customize the content

All content is in `src/content/`. You don't need to edit components.

| File            | Contains                                                                                  |
| --------------- | ----------------------------------------------------------------------------------------- |
| `profile.ts`    | Name, summary, location, availability, email, social links, languages, CV and photo paths |
| `experience.ts` | Internships (the first one is featured on the Home page)                                  |
| `projects.ts`   | Projects, their flow diagrams, and optional `links: { repo, demo }` buttons               |
| `education.ts`  | Degrees                                                                                   |
| `skills.ts`     | Skill categories                                                                          |

Files in `public/`:

- `public/cv.pdf`: shows the "Download CV" button (Home and About)
- `public/profile.jpg`: shows your photo on the About page (square, at least 640×640)

The button and photo stay hidden until the file exists. On Windows, check the real file name
with file extensions visible: naming a file "cv.pdf" in Explorer can produce `cv.pdf.pdf`.

The Skills page links each skill to the internships and projects whose `stack` contains the
same name, so keep names consistent (e.g. `"PostgreSQL"` everywhere). Colors are CSS variables
in `src/app/globals.css`; fonts are set in `src/app/layout.tsx`.

## Deploy to Vercel

1. **Push the code to GitHub.** Create an empty repository on GitHub (no README), then from
   this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Chahama/<repository-name>.git
   git push -u origin main
   ```
2. **Import the project.** Go to https://vercel.com/new, sign in with GitHub, and import the
   repository. Vercel detects Next.js; keep the default build settings.
3. **Add environment variables.** In the import screen (or later in **Project → Settings →
   Environment Variables**), add `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Add
   `NEXT_PUBLIC_SITE_URL` only if you use a custom domain.
4. **Deploy.** Click **Deploy** and wait for the build to finish (about a minute). This site is
   live at https://portfolio-eight-gamma-j6glr40e5s.vercel.app.
5. **Later changes** deploy automatically: every push to `main` updates the site, and other
   branches get preview URLs. If you change an environment variable, redeploy from the
   Vercel dashboard (**Deployments → ⋯ → Redeploy**) for it to take effect.

## Post-deploy checklist

- [ ] **Photo:** add `public/profile.jpg` (square, at least 640×640, under 1 MB), then commit
      and push. It appears on the About page after the redeploy.
- [ ] **Custom domain (optional):** Vercel → Project → **Settings → Domains → Add**, follow the
      DNS instructions, then set `NEXT_PUBLIC_SITE_URL=https://your-domain` in **Settings →
      Environment Variables** (or change `siteUrl` in `src/content/profile.ts`) and redeploy.
- [ ] **Google Search Console:** add a **URL prefix** property for the site URL. Choose the
      **HTML file** verification method, put the downloaded `google….html` file in `public/`,
      push, wait for the redeploy, then click **Verify**. Then **Sitemaps → Add a new sitemap
      →** `sitemap.xml`. Repeat for a custom domain if you add one.
- [ ] **Share the link:** add the site URL to your CV (then replace `public/cv.pdf`) and to
      LinkedIn (**Contact info → Website** and the **Featured** section).
