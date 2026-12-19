---
name: portfolio-audit
description: "Perform a read-only portfolio audit. Do not fix files or deploy."
---

# portfolio-audit

## When to use
Perform a read-only portfolio audit. Do not fix files or deploy.

## Required inputs
Branch or URL, requested areas, target devices and baseline if known. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Record the revision and distinguish local preview from production. Inspect links, assets, claims, metadata and fallback HTML.
3. Test at phone and desktop widths, keyboard navigation, disabled scripts and reduced motion. Record console errors and failed requests. Do not submit forms.
4. Review accessibility, SEO, speed and privacy. Separate measured results from recommendations and provide reproduction steps.

## Security and privacy
- Inspect the approved diff, assets, all previews, document metadata, URLs and reachable history for private details and credentials. Report locations without reproducing sensitive values. Never stage private originals or raw audit logs.
- Confirm both the gallery link and viewer use a permanently stamped public copy. Inspect signatures, codes, identifying fields and legibility. Verify old media URLs and screenshot paths, including caches. A watermark cannot prevent copying.
- Check HTTP redirect, TLS verification limitations, mixed content, CSP, framing, nosniff, referrer, permissions, HSTS, DNSSEC and branch protection. Separate live observations from proposed Cloudflare changes. Keep infrastructure and history unchanged without explicit approval.
- Test CSS, local fonts, the portrait data mask, navigation, animation, keyboard viewer, direct no-script links and contacts under the effective policy. Check console violations and third-party requests including Cloudflare injections.

## Validation
Confirm findings against evidence, redact sensitive values and verify the working tree is unchanged. Keep the review read-only.

## Expected output
Prioritized read-only report with evidence, impact and suggested fixes. Explain decisions plainly. List actual checks, failures and skipped checks.
