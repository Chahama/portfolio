# Chahem Mouhamed Amine: portfolio

Personal portfolio of Chahem Mouhamed Amine, a Software Engineering & Artificial Intelligence
student at TEK-UP University looking for an end-of-studies internship (PFE). It presents his
profile, internships, projects and skills, and includes a working contact form. It's built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui and Framer Motion, has light and
dark themes, and is ready to deploy on Vercel.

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

| Variable               | Required                 | What it is                                                                                                                                                                                                  |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | For the form             | API key from [Resend](https://resend.com). Sign up (free plan), then go to **API Keys → Create API Key** at https://resend.com/api-keys. It starts with `re_`.                                              |
| `CONTACT_TO_EMAIL`     | For the form             | Where messages are delivered. Until you verify a domain in Resend, this **must be the email you signed up to Resend with**.                                                                                 |
| `NEXT_PUBLIC_SITE_URL` | Only for a custom domain | Public URL without a trailing slash, e.g. `https://amine-chahem.vercel.app`. Used for canonical URLs, the Open Graph image and the sitemap. When empty on Vercel, the production URL is used automatically. |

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
4. **Deploy.** Click **Deploy** and wait for the build to finish (about a minute). Your site is
   live at `https://<project-name>.vercel.app`.
5. **Later changes** deploy automatically: every push to `main` updates the site, and other
   branches get preview URLs. If you change an environment variable, redeploy from the
   Vercel dashboard (**Deployments → ⋯ → Redeploy**) for it to take effect.

## Post-deploy checklist

- [ ] Open every page on your phone and on a computer, in light and dark mode.
- [ ] Send yourself a test message from the Contact page and check it arrives (look in spam
      the first time). Reply to it and check the reply goes to the sender's address.
- [ ] Click the GitHub, LinkedIn and email links, and the "Download CV" button.
- [ ] Paste your URL into https://www.opengraph.xyz to check the social preview image.
- [ ] Submit `https://<your-site>/sitemap.xml` in
      [Google Search Console](https://search.google.com/search-console) (add the site as a
      URL-prefix property, verify it, then **Sitemaps → Add a new sitemap**).
- [ ] Add the site URL to your LinkedIn profile and CV.
