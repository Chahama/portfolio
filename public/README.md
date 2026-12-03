# public/

Put `cv.pdf` and `profile.jpg` here.

| File          | Used for                                | Notes                                   |
| ------------- | --------------------------------------- | --------------------------------------- |
| `cv.pdf`      | "Download CV" button (Home hero, About) | Exact name, lowercase                   |
| `profile.jpg` | Portrait on the About page              | Square, at least 640×640 px, under 1 MB |

The button and the photo stay hidden until the files exist, so nothing breaks before you add
them. Their paths are set in `src/content/profile.ts` (`resumeUrl` and `photo`).

Everything in this folder is public: `public/cv.pdf` is served at
https://portfolio-eight-gamma-j6glr40e5s.vercel.app/cv.pdf.
Don't put anything private here.

Favicons, the Open Graph image, `robots.txt` and `sitemap.xml` are generated from `src/app/`,
so don't add files with those names here (Next.js fails the build on duplicate routes).
