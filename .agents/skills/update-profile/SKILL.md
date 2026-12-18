---
name: update-profile
description: "Update public biography, portrait, education, contact, social links, résumé or journey. Skip project edits."
---

# update-profile

## When to use
Update public biography, portrait, education, contact, social links, résumé or journey. Skip project edits.

## Required inputs
Approved wording, public fields or links, and sanitized assets with usage permission where applicable. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Compare requested fields with profile, social and journey in js/data.js. Confirm current dates, preferred wording and public visibility.
3. Update supported fields and corresponding HTML metadata and fallbacks. For a portrait remove location metadata, optimize in assets/images/profile/ and set photo and photoAlt. Clear photo for MG.
4. Use journey for confirmed education milestones. Flag unsupported résumé or education layouts for separate implementation. Keep private files out of the repository.

## Validation
Check image proportions, fallback, links and mail draft recipient without sending. Compare static and rendered introductions. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Public field summary, asset paths and any unsupported requests. Explain decisions plainly. List actual checks, failures and skipped checks.
