# Portfolio content plan

Proposal only. No rendering changes or new data fields are active in this phase.

## One place to edit

Keep the existing window.SITE_DATA object in js/data.js. Use plain text and relative asset paths. Leave missing links null and lists empty. Avoid copying biographies or project summaries into a second editable store.

| Area | Current fields | Suggested extension |
| --- | --- | --- |
| Identity and contact | profile.name, status, intro, about, email | Optional public contact preference and resume with a sanitized PDF path and descriptive label |
| Photos | profile.photo and photoAlt | Keep one optimized portrait unless additional approved variants are needed |
| Education and journey | journey entries with when, title, text | Add optional kind for education and derive the education view by filtering the same entries |
| Skills and learning | skills categories with name and level, profile.learningFocus text | Give skills stable IDs and reference them in a focus list. Generate the focus sentence from names. Current study can include an actively used skill. |
| Projects | projects with summary, does, learned, tech, links and image | Add status, contribution and optional caseStudy with problem, approach, tradeoffs and verified outcome |
| Credentials | certificates with file, type, issuer, date and verifyUrl | Add kind for achievements and support entries without a document |
| Social profiles | social entries with label and url | Keep approved HTTPS links only |

## Future static HTML workflow

1. Keep editing js/data.js. Make the same plain data object available to a small local vanilla JavaScript script using Node’s built-in modules. Load only trusted reviewed code. No database, package dependency or hosted service is needed.
2. Validate required fields, level values, unique IDs, links and local files. Escape text and attributes. Allow only safe local paths and approved URL schemes. Exclude private material before editing the file.
3. Generate marked regions of index.html, including metadata, introduction, biography, education, skills, projects, credentials, journey and ordinary contact, résumé and social links. Omit empty sections and matching navigation. Provide normal document links for previews.
4. Replace duplicate browser-side rendering with enhancements for navigation, dialogs and motion. Keep mobile navigation usable without scripts. Provide a visible email link independently of the form.
5. Document a single regeneration command when implemented. Commit the generated HTML with the source so Pages still serves plain files. Add a check that regeneration produces no differences. Test with JavaScript disabled and enabled, checking identical facts, links and no duplicate sections.

Until implemented, follow README.md for manual introduction and metadata updates. Most sections still require JavaScript.

## Private intake checklist

Use this as a blank guide in conversation. Never commit a filled private questionnaire. Skip anything you prefer to omit.

- [ ] Preferred public name, role, short introduction, biography, goals and optional broad location
- [ ] Current education, public institution if desired, dates, milestones and learning journey
- [ ] Technical skills, level for each, current focus and examples of use
- [ ] Public contact choice, verified social URLs and optional sanitized résumé
- [ ] Approved portrait with usage rights, alt text and location metadata removed, or keep MG
- [ ] Per project, source link or sanitized walkthrough, contribution, status, technology, actual features, challenge, solution, lessons and optional demo or screenshot
- [ ] Per credential or achievement, title, issuer, date, description, optional safe verification link and redacted public evidence
- [ ] Confirm what may be public. Exclude private addresses, student identifiers, secrets, sensitive QR codes and original private records.
