# Sushant Behal - Portfolio

A modern, multi-page portfolio website built with HTML and Tailwind CSS.

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Home - Hero, services, featured projects |
| `about.html` | About - Detailed bio, journey, philosophy |
| `projects.html` | Projects - Detailed case studies with code examples |
| `experience.html` | Experience - Career timeline with achievements |
| `skills.html` | Skills - Technical skills with progress bars |
| `contact.html` | Contact - All contact options and FAQ |

## View Locally

Simply open `index.html` in any browser:

```bash
open ~/portfolio/index.html
# or just double-click the file
```

All navigation links work locally - no server required!

## Deploy to Cloudflare Pages (Free)

1. Push this folder to a GitHub repository
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Build settings:
   - Build command: (leave empty)
   - Build output directory: `/` or `.`
6. Deploy!

Your site will be live at `your-project-name.pages.dev`

## Deploy to GitHub Pages (Free)

1. Create a new GitHub repository
2. Push these files to the `main` branch
3. Go to repo Settings → Pages
4. Source: Deploy from branch → `main` → `/ (root)`
5. Save

Your site will be live at `yourusername.github.io/repo-name`

## Custom Domain

After deploying:
1. Buy a domain (Namecheap, Google Domains, Cloudflare)
2. Add CNAME record pointing to your pages URL
3. Configure custom domain in the hosting dashboard

Recommended domains:
- `sushantbehal.dev` (~$12/year)
- `behal.dev`
- `sushant.dev`

## Files

```
portfolio/
├── index.html       # Home page
├── about.html       # About page
├── projects.html    # Projects/case studies
├── experience.html  # Career timeline
├── skills.html      # Skills with progress bars
├── contact.html     # Contact page
├── styles.css       # Custom CSS (progress bars, animations)
├── favicon.svg      # Browser tab icon
└── README.md        # This file
```

## Customization

### Update Content
- Edit HTML files directly
- All text is inline - no build step needed

### Colors (Tailwind)
- Primary: `emerald-400/500` (green accent)
- Secondary: `blue-400/500`, `purple-400/500`
- Background: `zinc-950` (near black)
- Text: `zinc-100` (off-white), `zinc-400/500` (muted)

### Skill Progress Bars
Edit `skills.html` - change the `style="width: XX%"` values:
```html
<div class="skill-progress-bar emerald" style="width: 95%"></div>
```

Color classes: `emerald`, `blue`, `purple`, `orange`, `red`, `cyan`

## Tech Stack

- HTML5
- Tailwind CSS (via CDN)
- Inter + JetBrains Mono fonts (Google Fonts)
- No JavaScript framework
- No build step required

## Performance

- Zero JavaScript for content (only mobile menu toggle)
- CSS animations are GPU-accelerated
- Fonts loaded async
- All assets from CDN
- Mobile-first responsive design

## Browser Support

Works in all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome for Android)
