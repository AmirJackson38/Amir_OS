---
name: debug
description: Diagnose a symptom and verify the requested repair
version: 1.1.0
requires_skills: []
requires_tools: []
---
# Debug

**Objective:** Explain the gap between expected and observed behavior on the affected host, version and input.

**Deliverable:** Evidence distinguishing the likely causes and, when requested, a targeted repair. If a method seems missing, check the correct object and version before declaring it unavailable.

**Acceptance:** Reproduce safely, compare the same case after the fix and check nearby behavior. If reproduction is blocked, label the diagnosis provisional and identify the discriminating test.
