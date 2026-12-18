---
name: update-skills
description: "Edit technical proficiency or current learning topics. Skip Codex automation skills."
---

# update-skills

## When to use
Edit technical proficiency or current learning topics. Skip Codex automation skills.

## Required inputs
Technology, category, owner-confirmed level, current focus and examples if available. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Confirm the level with Monsoon. Never infer proficiency from dependencies.
3. Edit the flat skills list using name, icon and level (Beginner, Intermediate, Advanced or Exploring).
4. Regenerate with node scripts/build.js. Verify the logo, name and visible proficiency at narrow and wide widths.

## Validation
Check spelling, supported levels, accessible level labels and agreement with the introduction. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Skills diff with level rationale and unresolved questions. Explain decisions plainly. List actual checks, failures and skipped checks.
