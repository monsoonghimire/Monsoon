---
name: add-certificate
description: "Add or correct a verified credential or achievement. Skip coursework still in progress."
---

# add-certificate

## When to use
Add or correct a verified credential or achievement. Skip coursework still in progress.

## Required inputs
Approved title, issuer, issue date, description, sanitized public image or PDF, alt text and optional public verification URL. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Confirm the credential and permission to share. Inspect metadata, QR codes, identifiers and linked records. Stop if sensitive or unconfirmed.
3. Check for duplicates by title, issuer and date. Optimize the sanitized asset in assets/certificates/. Never commit the original private document.
4. Copy the commented certificates example in js/data.js as an active entry. Set file, type (image or pdf), alt and verified fields. Omit unavailable verification links.

## Validation
Check path case, preview, keyboard close for images, PDF opening and verification destination. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Credential entry, safe asset path and preview findings. Explain decisions plainly. List actual checks, failures and skipped checks.
