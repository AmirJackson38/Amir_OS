---
name: verify
description: Check the requested result and report evidence and gaps
version: 1.1.0
requires_skills: []
requires_tools: []
---
# Verify

**Objective:** Establish which acceptance criteria the actual deliverable meets.

**Deliverable:** Match each material claim to direct evidence. For code, inspect the diff and run relevant tests; for docs, validate references; for memory tools, check source preservation and view budgets. For batches, reconcile expected IDs with readbacks. For media, inspect the final file and check original state was restored.

**Acceptance:** Distinguish pass, fail and untested. Samples support only sampled claims. In an implementation task, correct failures and recheck. In a review-only task, report findings without edits.
