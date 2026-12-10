# Monsoon Ghimire — Portfolio

Plain HTML, CSS and JavaScript. No build step, no frameworks. Hosted on GitHub Pages at https://monsoonghimire.com.np/

All content lives in **`js/data.js`**. Edit that file; nothing else needs to change.

## Structure
```
index.html          page structure and metadata
css/                style.css (tokens + components), animations.css, responsive.css
js/                 data.js (your content), main.js (rendering), navigation.js, animations.js
assets/images/      profile/, projects/, general/
assets/certificates/  certificate images and PDFs
assets/documents/   other documents
assets/icons/       favicon.svg
CNAME  .nojekyll    keep both (custom domain, GitHub Pages)
```

## Common edits (all in `js/data.js`)
- **Email:** set `profile.email`. Until then the site shows "Email address coming soon".
- **Profile photo:** save it to `assets/images/profile/`, then set `profile.photo` (e.g. `"assets/images/profile/monsoon-ghimire.jpg"`) and `profile.photoAlt`. It is shown at its original proportions, never cropped.
- **Personal info:** `profile.status`, `intro`, `learningFocus`, `about` (list of paragraphs).
- **Social links:** edit the `social` list (`label` + `url`). They update in the hero, contact and footer.
- **Skills:** edit `skills`. Level is `"using"`, `"basic"` or `"exploring"`. Keep it honest.
- **Add a project:** copy a block in `projects` and fill it in. Use `repo` and `demo` for full URLs (or `null`). Optional screenshot: save to `assets/images/projects/` and set `image` and `imageAlt`.
- **Add a certificate:** save the file in `assets/certificates/` (e.g. `python-course-2026.jpg` or `.pdf`) and add an entry (see the commented example): `title`, `issuer`, `date`, `description`, `file`, `type` (`"image"` or `"pdf"`), `alt`, optional `verifyUrl`. Images open in a preview; PDFs open in a new tab.
- **Add a timeline entry:** add to `journey` with `when` (free text), `title`, `text`. Only add what is true.

## Deploying
1. Copy these files into the repository root (keep the existing `CNAME` if it differs; it must contain only `monsoonghimire.com.np`).
2. Commit and push to the branch GitHub Pages already serves.
3. In repo Settings → Pages, confirm the source branch and that the custom domain is `monsoonghimire.com.np` with HTTPS enforced. Do not change DNS.
4. Open the live site and check the console, links and images.

## Local preview
`python3 -m http.server` in this folder, then open http://localhost:8000
