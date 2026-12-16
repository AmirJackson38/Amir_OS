---
name: deploy
description: Deploy a verified build to an authorized target
version: 1.1.0
requires_skills: []
requires_tools: []
---
# Deploy

**Objective:** Run the intended build on the exact approved target with recoverable state.

**Deliverable:** Confirm authorization, build identity, backup and rollback path before deployment. Respect project-specific release and hardware gates.

**Acceptance:** Verify the deployed revision and a representative live operation. On regression, stop rollout, use the approved recovery path and check service again. Report actual final state.
