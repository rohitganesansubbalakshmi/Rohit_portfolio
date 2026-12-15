# G.S.Rohit — Portfolio

A React portfolio site. Built with Vite, React, Tailwind CSS and Framer Motion.

## Running it

You need Node.js 18 or newer.

```bash
npm install
npm run dev      # local dev server, usually http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Making the contact form deliver to your inbox

The form is wired to **EmailJS**, which sends mail straight from the browser —
no backend server needed, so it works on free static hosts like Netlify,
Vercel or GitHub Pages.

Open `src/data/emailConfig.js` and replace the three placeholders:

1. Sign up at [emailjs.com](https://www.emailjs.com) (free tier is enough).
2. **Email Services → Add New Service** → connect your Gmail account.
   Copy the **Service ID** into `EMAILJS_SERVICE_ID`.
3. **Email Templates → Create New Template.** Use these variables in the
   template body: `{{from_name}}`, `{{from_email}}`, `{{subject}}`,
   `{{message}}`. Set the template's *To email* to
   `rohitganesansubbalakshmi@gmail.com`. Copy the **Template ID** into
   `EMAILJS_TEMPLATE_ID`.
4. **Account → General** → copy your **Public Key** into `EMAILJS_PUBLIC_KEY`.

Set "Allowed origins" in the EmailJS dashboard to your live domain so nobody
else can use your sending quota.

**Before you do this**, the form still works — it falls back to opening the
visitor's own email app with the message pre-filled. So the contact section is
never broken, it just requires one extra click from the visitor.

## Things to replace before publishing

Search the project for `PLACEHOLDER_` — every item that needs your input is
marked that way.

| Where | What |
|---|---|
| `src/data/content.js` | Your real GitHub and LinkedIn URLs |
| `src/data/emailConfig.js` | The three EmailJS keys |
| `src/components/ProjectMockup.jsx` | Project preview graphics (see below) |

## Replacing placeholder images

Project cards currently show generated placeholder graphics rather than fake
screenshots. To use real screenshots:

1. Drop your images into `public/projects/` (e.g. `public/projects/bat.png`).
2. Add an `image` field to each project in `src/data/content.js`:
   ```js
   { id: 'bat-matrimony', image: '/projects/bat.png', /* ... */ }
   ```
3. In `ProjectMockup.jsx`, render an `<img>` when `image` is present:
   ```jsx
   if (image) return <img src={image} alt={`${title} interface`} loading="lazy"
                          className="h-full w-full object-cover" />
   ```

Keep images under ~300 KB each and use `loading="lazy"` so the page stays fast.

## Editing content

All text, projects, skills and links live in **`src/data/content.js`**. You
shouldn't need to touch component files to update copy — change the data file
and everything re-renders.

## Structure

```
src/
  App.jsx                    section composition, scroll progress, skip link
  index.css                  design tokens, base styles, reduced-motion
  data/
    content.js               all site content — single source of truth
    emailConfig.js           EmailJS keys
  components/
    Navbar.jsx               sticky nav + mobile menu
    Hero.jsx                 headline + load animation
    About.jsx                "More than just code." + capabilities
    Projects.jsx             case-study grid
    ProjectModal.jsx         full case-study detail view
    ProjectMockup.jsx        preview graphic / screenshot slot
    TechStack.jsx            six filterable skill categories
    Experience.jsx           timeline
    Services.jsx             four service cards
    Process.jsx              four-step process with scroll-drawn rail
    HardwareProjects.jsx     secondary embedded work (collapsible)
    Contact.jsx              working contact form
    Footer.jsx
    NodeMark.jsx             recurring four-node motif
```

## Deploying

### Deploy with Vercel

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com), choose **Add New → Project**, and
   import the repository.
3. Use the Vite defaults: build command `npm run build` and output directory
   `dist`. Deploy the project and use the provided `*.vercel.app` address, or
   connect a custom domain in **Project Settings → Domains**.
4. Open the live URL and check that the page and contact section work.

Netlify works too: import the repository and use build command
`npm run build` with publish directory `dist`.

### Help search engines find the site

The page title, description, social sharing tags and Person structured data are
in `index.html`. The canonical URL, structured data, `public/robots.txt` and
`public/sitemap.xml` currently use the Vercel URL shown above. If you connect a
custom domain, update those URLs to the final HTTPS domain consistently before
deploying. Then:

1. Add the site in [Google Search Console](https://search.google.com/search-console)
   and verify ownership. The Google verification meta tag is in `index.html`;
   use the exact token Search Console provides if it asks for HTML-tag
   verification.
2. In Search Console, open **Sitemaps** and submit
   `https://your-domain.example/sitemap.xml`, replacing the example with the
   live domain. Check that the sitemap is read without errors.
3. Use **URL Inspection** for the homepage, run **Test Live URL**, and request
   indexing once the deployed page is accessible and the canonical URL is
   correct.
4. Check **Pages** in Search Console over the following days for crawl or
   indexing issues. Keep your name and services consistent across the site,
   LinkedIn and GitHub, and link those profiles back to your portfolio.

Indexing can take days or weeks. These steps improve discoverability but cannot
guarantee the first search result; ranking depends on the exact search phrase,
competition and the site's reputation over time.

## Accessibility and motion

Semantic landmarks, keyboard-navigable throughout, visible focus rings, alt
text and ARIA labels on interactive elements, and `prefers-reduced-motion`
respected — animations switch off for visitors who've asked their system to
reduce motion, and the layout holds up without them.
