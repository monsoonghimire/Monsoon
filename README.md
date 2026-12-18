# Monsoon Ghimire’s portfolio

[Live site](https://monsoonghimire.com.np/) · Plain HTML, CSS and JavaScript. No build or package installation required.

## Work safely

Read [AGENTS.md](AGENTS.md). GitHub Pages serves the root of `main`. Only develop on `redesign/portfolio-v2`. Keep CNAME, Pages and Cloudflare settings unchanged. A development push does not authorize a release.

For a fresh local copy, run

```sh
git clone --branch redesign/portfolio-v2 https://github.com/monsoonghimire/Monsoon.git
cd Monsoon
git status --short --branch
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a browser. Stop the preview with Ctrl+C. In an existing checkout, inspect `git status` first. With a clean tree, run `git fetch origin`, `git switch redesign/portfolio-v2` and `git pull --ff-only origin redesign/portfolio-v2`. Stop if Git reports conflicts or divergence.

## File map

- `index.html` holds page sections, navigation, introductory fallback text and search metadata.
- `css/style.css` defines the design system and layout. `css/responsive.css` adjusts screen sizes. `css/animation.css` provides optional motion.
- Root `animations.css` is an unused older copy retained for review. Edit only the active stylesheet in css/.
- `js/data.js` contains portfolio data. `js/main.js` renders it and handles contact and certificate previews. `js/navigation.js` manages the menu and active section. `js/animation.js` triggers optional effects.
- `assets/icons/favicon.svg` is the temporary MG tab icon. `CNAME` holds the production domain.
- `AGENTS.md` defines repository rules. This README covers maintenance.

## Update content

Edit one entry at a time in `js/data.js`. Copy an existing item, keep commas between items and check the preview after saving. Only use verified public information. Create the suggested media directories when adding the first file. Use lowercase filenames, exact capitalization in paths and optimized files without private metadata.

| Update | Steps |
| --- | --- |
| Profile and SEO | Edit profile.status, intro, learningFocus and about. Match the static introduction, title, description and sharing metadata in index.html to verified changes. |
| Contact and social | Set profile.email only to an approved public address. The form opens a local email app and cannot send directly. Check the draft recipient without sending. Edit social entries using label and a full HTTPS url. |
| Portrait | Save under assets/images/profile/ and set profile.photo and photoAlt. An empty path displays MG. |
| Skills | Add a category or copy an item with name and level. Use using, basic or exploring. |
| Projects | Copy a project. Fill name, summary, does, learned and tech. State learning or experimental status in the summary. Use full HTTPS repo and demo links or null. Set image and imageAlt for screenshots under assets/images/projects/. |
| Certificates | Follow the commented example in certificates. Redact private details first. Place files under assets/certificates/, set file and type (image or pdf), title, issuer, date, description, alt and optional verifyUrl. Check preview and verification links. |
| Journey | Add a verified milestone with when, title and text. |
| Branding | Edit shared variables in css/style.css. Replace assets/icons/favicon.svg at the same path and check the tab after refreshing. |

## Test and share development work

1. Check desktop, laptop, tablet and phone sizes. Look for clipping, side scrolling and unreadable text. Test keyboard focus, menu links and contact behavior.
2. Reload with browser developer tools open. Check Console for errors and Network for missing resources. Verify the favicon and edited links or media.
3. Try reduced motion and block js/animation.js. Content and navigation should remain usable. With all scripts disabled, the introduction and GitHub fallback remain, but dynamic sections still require JavaScript.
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
| [portfolio-manager](.agents/skills/portfolio-manager/SKILL.md) | `$portfolio-manager Inventory public evidence without editing files.` |
| [add-certificate](.agents/skills/add-certificate/SKILL.md) | `$add-certificate Check this redacted certificate for readiness before adding it.` |
| [add-project](.agents/skills/add-project/SKILL.md) | `$add-project Review this repository and draft a learning project entry.` |
| [update-skills](.agents/skills/update-skills/SKILL.md) | `$update-skills Review my current learning topics with me.` |
| [update-profile](.agents/skills/update-profile/SKILL.md) | `$update-profile Check my proposed biography and photo before editing.` |
| [portfolio-design](.agents/skills/portfolio-design/SKILL.md) | `$portfolio-design Review the desktop hierarchy without editing.` |
| [portfolio-audit](.agents/skills/portfolio-audit/SKILL.md) | `$portfolio-audit Audit the development branch read-only.` |
| [portfolio-release](.agents/skills/portfolio-release/SKILL.md) | `$portfolio-release Prepare a release review only. Do not merge or publish.` |

For content updates, supply the verified fields listed in **Update content** above. To add a technical skill, give the category, technology and level. To add a Codex workflow, create a unique lowercase hyphenated folder under .agents/skills/, copy the SKILL.md structure, match its name to the folder, define a narrow trigger and test it with a read-only prompt. Keep the production safeguards and update this table.

### Preview and approval

Ask for a local preview using the instructions above, the changed files, before/after screenshots if relevant and the actual checks. Review the [branch comparison](https://github.com/monsoonghimire/Monsoon/compare/main...redesign/portfolio-v2). This repository is public, so even a development commit exposes its contents. Never upload private originals. To approve development only, say “I approve these changes on redesign/portfolio-v2 only. Do not merge or publish.” A release needs separate explicit approval naming the reviewed commit, merge to main and resulting Pages publication.

See the [content plan and blank intake checklist](docs/content-plan.md) for proposed extensions.
