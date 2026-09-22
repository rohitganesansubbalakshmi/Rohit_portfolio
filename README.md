# G. S. Rohit — Portfolio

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

Run `npm run build`, then upload the `dist/` folder — or connect the repo to
Netlify or Vercel, which detect Vite automatically (build command
`npm run build`, publish directory `dist`).

## Accessibility and motion

Semantic landmarks, keyboard-navigable throughout, visible focus rings, alt
text and ARIA labels on interactive elements, and `prefers-reduced-motion`
respected — animations switch off for visitors who've asked their system to
reduce motion, and the layout holds up without them.
