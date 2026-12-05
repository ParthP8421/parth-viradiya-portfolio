# Parth Viradiya — Portfolio

Personal portfolio website of **Parth Viradiya**, Full Stack Developer (Angular, Node.js & .NET) based in Surat, India.

Built with plain **HTML5, CSS3 and vanilla JavaScript**: no frameworks, no build step, no dependencies.

## Features

- Minimal light design with a sticky header and a responsive mobile menu
- Sections: Home, About, Skills, Projects, Experience & Education, Services, Contact
- Smooth scrolling, subtle reveal-on-scroll animations, and nav highlighting for the current section
- Contact form with client-side validation that opens the visitor's email app (`mailto:`), with no backend required
- Downloadable resume (PDF)
- Optimized images (WebP with JPEG fallback, responsive `srcset`)
- SEO and sharing: meta description, Open Graph / Twitter tags, JSON-LD `Person` schema
- Accessibility: semantic HTML, skip link, keyboard-friendly navigation, visible focus states, `prefers-reduced-motion` support

## Project structure

```
├── index.html                 # Page markup and content
├── css/
│   └── style.css              # All styles (design tokens at the top)
├── js/
│   └── script.js              # Header, mobile nav, scroll spy, reveal, contact form
└── assets/
    ├── images/                # Portrait, Open Graph image, favicons
    └── documents/
        └── Parth-Viradiya-Resume.pdf
```

## Running locally

No installation is needed. Either open `index.html` directly in a browser, or serve the folder:

```bash
# Python
python -m http.server 5173

# or Node.js
npx serve .
```

Then visit http://localhost:5173.

## Deployment

The site is fully static. Upload `index.html`, `css/`, `js/` and `assets/` to any static host, such as GitHub Pages, Netlify, Vercel or a regular web server.

After deploying, update the Open Graph image to an absolute URL in `index.html` so link previews work on social platforms:

```html
<meta property="og:image" content="https://your-domain.com/assets/images/og-image.jpg">
```

## Customizing

| What                 | Where                                                                       |
| -------------------- | --------------------------------------------------------------------------- |
| Colors, spacing, fonts | CSS custom properties in `:root` at the top of `css/style.css`             |
| Text content         | Directly in `index.html`, one `<section>` per page section                  |
| Contact email for the form | `CONTACT_EMAIL` at the top of `js/script.js`                          |
| Resume               | Replace `assets/documents/Parth-Viradiya-Resume.pdf` (keep the file name, or update the link) |
| Portrait             | Replace the `parth-viradiya-*.webp` / `.jpg` files in `assets/images/` (4:5 ratio) |

### Adding a project

In the `#projects` section of `index.html`, duplicate the `<article class="project">` block and update its title, description, highlights, technology list and links. Remove any link that is not live.

### Connecting the contact form to a backend

The form currently builds a `mailto:` link. To send messages directly instead, replace the `submit` handler in `initContactForm()` (`js/script.js`) with a `fetch()` call to your API or form service, and update the note under the form button.

## Browser support

Latest versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.

## Contact

- Email: [parthpatel6194109@gmail.com](mailto:parthpatel6194109@gmail.com)
- LinkedIn: [parth-viradiya-1457a1213](https://www.linkedin.com/in/parth-viradiya-1457a1213/)
- GitHub: [ParthP8421](https://github.com/ParthP8421)

---

© Parth Viradiya. All rights reserved.
