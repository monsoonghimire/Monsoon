---
name: portfolio-release
description: "Prepare a release review only when requested. Invocation alone never authorizes merging or publishing."
---

# portfolio-release

## When to use
Prepare a release review only when requested. Invocation alone never authorizes merging or publishing.

## Required inputs
Exact candidate SHA, main SHA, latest successful Pages deployment, reviewed diff, test evidence and owner decision. Ask only for missing essentials. Never invent facts or test results.

## Workflow
1. Read and follow root AGENTS.md and README.md. Verify monsoonghimire/Monsoon, branch `redesign/portfolio-v2` and pending changes. Keep all development there. Preserve private data and hosting settings. Never change main or publish without explicit owner approval.
2. Read the release and rollback procedure in README.md. Check the latest successful deployment and record its commit separately from main. Stop on unexplained differences.
3. Review the full candidate diff, privacy, configuration and tests. Report blockers, rollback target and preview. Stop if required checks fail or are missing.
4. Stop for explicit user approval identifying the exact commit, merge into main and resulting Pages publication. Recheck both heads and invalidate approval on changes. Only perform explicitly authorized actions. Never change hosting settings.

## Cache checks before approval
- In a clean copy of the candidate run `node scripts/build.js --check` before generating anything. Stop if a generated page or asset is missing, stale or modified. Fix on development, commit all outputs and repeat review for the new SHA.
- Verify every generated page loads the hash-named CSS and every interactive page loads hash-named JS. Compare served bytes with the sources. Confirm previously published hash files remain available for cached HTML. Never reuse a URL for new bytes.
- Test navigation and layout at phone and desktop sizes with the prior release cached and with a fresh profile. Include a no-script check. Document any device limitations.

## Cache checks after an authorized deployment
- Inspect the public HTML, CSS and JS with ordinary and fresh requests. Check HTTP status, MIME types, cache headers and SHA-256 digests against the candidate. Test a returning browser and check the console. Report mixed versions separately from deployment failures.
- If stale, distinguish browser storage from CDN caching using response headers and fresh requests. Do not change Cloudflare, purge caches or roll back without authorization.

## Security and privacy
- Inspect the approved diff, assets, all previews, document metadata, URLs and reachable history for private details and credentials. Report locations without reproducing sensitive values. Never stage private originals or raw audit logs.
- Confirm both the gallery link and viewer use a permanently stamped public copy. Inspect signatures, codes, identifying fields and legibility. Verify old media URLs and screenshot paths, including caches. A watermark cannot prevent copying.
- Check HTTP redirect, TLS verification limitations, mixed content, CSP, framing, nosniff, referrer, permissions, HSTS, DNSSEC and branch protection. Separate live observations from proposed Cloudflare changes. Keep infrastructure and history unchanged without explicit approval.
- Test CSS, local fonts, the portrait data mask, navigation, animation, keyboard viewer, direct no-script links and contacts under the effective policy. Check console violations and third-party requests including Cloudflare injections.

Block release on accidental disclosure, broken dependencies or policy regressions. Get explicit approval for the reviewed SHA and disclose residual historical access before merging. Recheck live headers, asset digests and public copies after release. Never restore unmarked images during a rollback without disclosing the risk and getting authorization.

## Validation
If authorized and executed, verify merge SHA, Pages success and live smoke checks. Report failures immediately. A rollback also requires separate explicit approval. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Readiness decision, evidence, approval state and rollback plan. Report deployment only when verified. Explain decisions plainly. List actual checks, failures and skipped checks.
