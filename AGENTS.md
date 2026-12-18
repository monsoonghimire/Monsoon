# Working on Monsoon Ghimire’s portfolio

These rules apply throughout this repository. Read README.md before editing.

## Protect production

- Develop only on `redesign/portfolio-v2`. Check the branch and working tree first. Preserve unrelated edits.
- Never edit, push or merge into `main`, publish, deploy or roll back production without Monsoon’s explicit approval for that action. Branch approval alone covers no production action.
- Preserve CNAME, GitHub Pages, Cloudflare, DNS and HTTPS settings. Never force-push or rewrite shared history.
- Before proposing a release, record the live commit, describe the changes and risks, run relevant checks and explain the rollback path.

## Identity and design

- Keep the portfolio authentic, professional and personal. Use Monsoon’s own examples and voice. Avoid generic AI-generated designs, slogans and copywriting.
- Never invent experience, skills, qualifications, certificates, testimonials or completed projects. Verify claims with Monsoon or primary evidence. Label learning projects, experiments and unfinished work accurately. Leave uncertain claims out.
- Prioritize polished desktop and laptop compositions with excellent mobile responsiveness. Check reading order, touch targets, line lengths and spacing at narrow widths.
- Maintain a consistent visual system using shared color, type, spacing and component rules. Avoid excessive gradients, glassmorphism, glow and distracting animation. Respect reduced motion.

## Engineering and content

- Use semantic HTML, modern CSS and vanilla JavaScript unless Monsoon explicitly approves a technology change.
- Keep updates beginner-friendly. Use js/data.js as the single source of personal information, skills, projects, certificates, journey and social links. Keep metadata and static fallbacks aligned. Avoid independent editable copies.
- Preserve essential content and usable links when JavaScript fails. Favor static HTML for core information. Keep optional effects isolated and content visible by default. Regenerate static pages using node scripts/build.js and check with node scripts/build.js --check.
- Optimize accessibility with meaningful headings, descriptive links, labels, alt text, contrast, keyboard support and visible focus. Maintain SEO with descriptive titles, accurate metadata, canonical URLs and crawlable content.
- Keep pages fast. Compress and resize photographs and visual assets, reserve image dimensions and defer below-the-fold images. Avoid unnecessary dependencies and third-party requests.
- Protect security and privacy. Never publish private information, credentials, API keys or sensitive certificate details, including in commits, screenshots or metadata. Strip location data and redact sensitive fields before adding files. Validate link schemes, render text safely and keep secrets off the client.

## Verification and handoff

- Test changes before requesting deployment approval. Follow the README checklist and reproduce relevant failure conditions. Report actual results, failures and skipped checks. Never claim an unperformed test passed.
- Explain important decisions and tradeoffs in beginner-friendly language. Document every recurring website update workflow in README.md and update instructions alongside code changes.
