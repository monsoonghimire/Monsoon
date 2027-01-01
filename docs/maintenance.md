# Monsoon Ghimire’s portfolio

[Live site](https://monsoonghimire.com.np/) · Plain HTML, CSS and JavaScript. No build needed to preview.

## Work safely

Read [AGENTS.md](../AGENTS.md). GitHub Pages serves the root of `main`. Only develop on `redesign/portfolio-v2`. Keep CNAME, Pages and Cloudflare settings unchanged. A development push does not authorize a release.

For a fresh local copy, run

```sh
git clone --branch redesign/portfolio-v2 https://github.com/monsoonghimire/Monsoon.git
cd Monsoon
git status --short --branch
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a browser. Stop the preview with Ctrl+C. In an existing checkout, inspect `git status` first. With a clean tree, run `git fetch origin`, `git switch redesign/portfolio-v2` and `git pull --ff-only origin redesign/portfolio-v2`. Stop if Git reports conflicts or divergence.

## File map and content updates

The committed HTML is ready to preview. Use Node.js 20+ to rebuild after editing content, CSS or JavaScript. No package installation is required. From the repository root, edit **js/data.js**, run `node scripts/build.js`, then run `node scripts/build.js --check`. Refresh the preview. Commit the data, approved assets and regenerated pages together. Never hand-edit generated HTML.

- **Browser caching** — Edit only `css/style.css` and `js/main.js` for styling and interactions. Rebuild, then commit the source, new hash-named copies in those folders and generated HTML together. The first 16 hex digits of each SHA-256 digest identify its contents. Never edit or overwrite a fingerprinted copy. Keep older copies for cached pages and rollbacks. Run `node scripts/build.js --check` from a clean checkout to catch missing or stale files.
- **Profile and education** — Edit profile fields and about paragraphs. Keep the display name and first name consistent. Use a public WebP portrait in assets/images/profile/ and update photo and photoAlt. Review the crop in css/style.css at desktop and phone widths.
- **Contacts** — Each social entry uses label, icon, value and an HTTPS url. Email uses value alone for its address. Keep GitHub for the Projects destination. Review all five contact links without sending messages.
- **Technical skills** — Copy a skills entry with name, level and icon. Levels are Beginner, Intermediate, Advanced or Exploring. Use a named symbol from scripts/build.js or an approved SVG basename in assets/icons/.
- **Certificates** — Copy one certificates entry. Fill title, issuer, date, type, description, details, width and height in pixels. Use only approved stamped files ending in -portfolio.webp under assets/certificates/. Redact private information before adding it. Check both the keyboard viewer and direct image link. See [privacy and release checks](security.md).
- **Projects** — Add an object to projects with name, status and summary plus optional HTTPS repo and demo links. Optional repoLabel and demoLabel customize link text; showStatus: false hides the status prefix without removing it from the data. For a preview, add image, imageAlt, imageWidth and imageHeight; optional stack is an array of technology names. Use a real, privacy-safe, optimized screenshot under assets/projects/. Verify the actual source and attribution first. Both the homepage and projects.html use projectIntro until the first verified project replaces it.
- **Site files** — scripts/build.js produces index.html, projects.html and 404.html. css/style.css includes responsive styles. js/main.js enhances navigation and native dialogs. The older animation and navigation files are inactive. Keep CNAME unchanged. When adding pages check robots.txt, sitemap.xml and the social preview in assets/share.jpg.
- **Licenses** — Manrope and Inter Latin variable WOFF2 files from Fontsource use the bundled SIL OFL notices. Brand SVGs from [Devicon v2.16.0](https://github.com/devicons/devicon/tree/v2.16.0) use assets/icons/LICENSE.txt. LinkedIn and Facebook colors were adapted for contrast. Marks belong to their respective owners.

## Test and share development work

1. Check desktop, laptop, tablet and phone sizes. Look for clipping, side scrolling and unreadable text. Test keyboard focus, menu links and contact behavior.
2. Reload with browser developer tools open. Check Console for errors and Network for missing resources. Verify the favicon and edited links or media.
3. Try reduced motion and block the generated js/main.*.js request. Content and navigation should remain usable. With all scripts disabled, verify all sections, menu links and direct certificate links remain available.
4. Run `git diff --check` and inspect `git status --short --branch`. Stage only reviewed files, inspect `git diff --cached`, commit and push only with `git push origin HEAD:refs/heads/redesign/portfolio-v2` from the development branch. Report what was tested and any limitations.

## Release and rollback

The verified pre-V2 production baseline is [1470b5c04c84b86a1ebcc4df5711b42699840792](https://github.com/monsoonghimire/Monsoon/commit/1470b5c04c84b86a1ebcc4df5711b42699840792), matching [successful Pages deployment 8447765961](https://api.github.com/repos/monsoonghimire/Monsoon/deployments/8447765961/statuses). It includes the original animation and favicon issues.

Before each release, confirm the latest successful Pages commit and record it as the new rollback point. Review the branch comparison and test results with Monsoon. Only merge into main with explicit approval. After an approved release, verify Pages succeeded and check the live domain, navigation and resources.

For a development mistake, revert the specific commit on the development branch with `git revert <commit-sha>` and retest. For a production rollback, first obtain explicit approval. Prepare a reviewed reversal of the offending release on the development branch after reconciling it with current main. For a merge commit whose first parent is the previous production version, use `git revert -m 1 <merge-sha>`. For a squash commit use ordinary git revert. Check the proposed diff against the recorded good commit, exclude unrelated development changes and preserve later valid edits. Stop if the reversal is unclear. Test locally and obtain explicit approval before merging the reversal into main. Verify the new Pages deployment and live site. Never force-push or change hosting settings to roll back.

## Using the repository skills

Each workflow lives in `.agents/skills/<name>/SKILL.md`. Its YAML header names the skill and describes when to use it. See the [official Codex guide](https://developers.openai.com/codex/skills/). Codex scans from the working directory up to the repository root. Open this branch in the project. Restart Codex if changes do not appear.

- In ChatGPT, type `@` and select a listed skill, then describe the task. A GitHub connection alone may not load repository skills.
- In Codex CLI or the IDE extension, type `$` or open `/skills` and select the name. Examples below use this syntax. Matching tasks may trigger skills automatically. Release requests are explicit only via agents/openai.yaml where supported.
- If the picker does not list the skill, paste this instruction into the GitHub-connected chat, replacing the name and task as needed.

> Read AGENTS.md, README.md and .agents/skills/portfolio-audit/SKILL.md from monsoonghimire/Monsoon at redesign/portfolio-v2 using GitHub. Follow that workflow to audit the development branch read-only. Do not merge or publish.

| Workflow and source | Example prompt |
| --- | --- |
| [portfolio-manager](../.agents/skills/portfolio-manager/SKILL.md) | `$portfolio-manager Inventory public evidence without editing files.` |
| [add-certificate](../.agents/skills/add-certificate/SKILL.md) | `$add-certificate Check this redacted certificate for readiness before adding it.` |
| [add-project](../.agents/skills/add-project/SKILL.md) | `$add-project Review this repository and draft a learning project entry.` |
| [update-skills](../.agents/skills/update-skills/SKILL.md) | `$update-skills Review my current learning topics with me.` |
| [update-profile](../.agents/skills/update-profile/SKILL.md) | `$update-profile Check my proposed biography and photo before editing.` |
| [portfolio-design](../.agents/skills/portfolio-design/SKILL.md) | `$portfolio-design Review the desktop hierarchy without editing.` |
| [portfolio-audit](../.agents/skills/portfolio-audit/SKILL.md) | `$portfolio-audit Audit the development branch read-only.` |
| [portfolio-release](../.agents/skills/portfolio-release/SKILL.md) | `$portfolio-release Prepare a release review only. Do not merge or publish.` |

For content updates, supply the verified fields listed in **File map and content updates** above. To add a technical skill, give the technology, icon and level. To add a Codex workflow, create a unique lowercase hyphenated folder under .agents/skills/, copy the SKILL.md structure, match its name to the folder, define a narrow trigger and test it with a read-only prompt. Keep the production safeguards and update this table.

### Preview and approval

Ask for a local preview using the instructions above, the changed files, before/after screenshots if relevant and the actual checks. Review the [branch comparison](https://github.com/monsoonghimire/Monsoon/compare/main...redesign/portfolio-v2). This repository is public, so even a development commit exposes its contents. Never upload private originals. To approve development only, say “I approve these changes on redesign/portfolio-v2 only. Do not merge or publish.” A release needs separate explicit approval naming the reviewed commit, merge to main and resulting Pages publication.

See the [content plan and blank intake checklist](content-plan.md) for proposed extensions.
