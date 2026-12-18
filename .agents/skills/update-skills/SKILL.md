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
2. Check the current skills list and ask about uncertain levels. Do not infer proficiency from dependencies or certificates.
3. Edit skills[].items in js/data.js using name and level. Choose using for active practice, basic for fundamentals or exploring for early study.
4. Update profile.learningFocus and the introductory HTML fallback if the learning focus changed. Avoid percentages and duplicate items.

## Validation
Check spelling, category, supported levels, accessible level labels and agreement with the introduction. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Skills diff with level rationale and unresolved questions. Explain decisions plainly. List actual checks, failures and skipped checks.
