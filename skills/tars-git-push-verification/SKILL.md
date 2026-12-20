---
name: tars-git-push-verification
description: "Confirming an authorized Git push"
---

# Verify the destination commit after a push

Fetch the intended remote branch and compare its full commit ID with the intended local commit. Report working tree changes separately. A clean tree or zero commits ahead alone cannot establish equality.

Report the observed result and any untested behavior. Use only actions authorized for the current task.

Version 1.0.0 · Proposal `bad295bfe7bf93f15f32`
