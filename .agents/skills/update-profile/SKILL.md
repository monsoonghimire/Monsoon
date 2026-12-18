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
2. Compare public profile and social fields with the approved text.
3. Update profile.about for education, profile.photo and photoAlt for the optimized public portrait, and social for contact rows. Remove metadata before staging.
4. Regenerate with node scripts/build.js and inspect visible text and metadata. Flag unsupported new features separately.

## Validation
Check image proportions, fallback, links and mail draft recipient without sending. Compare static and rendered introductions. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Public field summary, asset paths and any unsupported requests. Explain decisions plainly. List actual checks, failures and skipped checks.
