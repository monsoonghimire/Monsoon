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

## Validation
If authorized and executed, verify merge SHA, Pages success and live smoke checks. Report failures immediately. A rollback also requires separate explicit approval. For edits, follow the README test checklist and inspect the final diff for unrelated changes.

## Expected output
Readiness decision, evidence, approval state and rollback plan. Report deployment only when verified. Explain decisions plainly. List actual checks, failures and skipped checks.
