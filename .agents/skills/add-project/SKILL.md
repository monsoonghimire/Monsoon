---
name: add-project
description: "Document a verified project or case study. Skip unsupported project claims."
---

# add-project

## When to use
Document a verified project or case study. Skip unsupported project claims.

## Required inputs
Source or walkthrough, owner contribution, status, working features, technologies, lessons and approved links or screenshots. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Verify implementation, attribution and learning or experimental status against the actual source.
3. Add name, status, summary and optional repo and demo HTTPS links to projects in js/data.js. Avoid duplicates.
4. Run node scripts/build.js. Check projects.html and all links. Request separate scope for expanded case studies.

## Validation
Check rendered claims against the source, open public links, inspect images for secrets and verify layout at phone and laptop widths. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Project entry or evidence gaps, attribution and demo status. Explain decisions plainly. List actual checks, failures and skipped checks.
