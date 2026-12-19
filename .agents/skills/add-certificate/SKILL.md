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
2. Verify issuer, title, date and permission. Inspect identifiers, signatures, QR codes and metadata for privacy risks.
3. Save only an approved lossless WebP display copy with an embedded PORTFOLIO COPY — monsoonghimire.com.np stamp in assets/certificates/ using a -portfolio.webp suffix. Add title, issuer, date, type, description, details, width, height and file to certificates in js/data.js.
4. Run node scripts/build.js. Verify image proportions, keyboard access and no-script direct links.

## Validation
Check path case, preview, keyboard close for images, and direct image destination. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Credential entry, safe asset path and preview findings. Explain decisions plainly. List actual checks, failures and skipped checks.
