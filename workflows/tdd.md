---
name: tdd
description: Build or repair one observable behavior at a time with regression tests
version: 1.0.0
requires_skills: []
requires_tools: []
---
# Test-driven development

Use for a testable change. Follow the affected project's startup checks first.

1. Describe one input, the public interface and the expected outcome. Choose a local fixture for hardware or network dependencies.
2. Write one test through that interface. Run it and inspect the failure. Fix unrelated setup errors before treating the failure as evidence of a bug.
3. Implement the smallest change that passes. Rerun the same command and check a neighboring case.
4. Simplify while tests pass. Repeat for the next behavior. Run the affected suite and review the final diff using [verify](verify.md).

For example, a prerequisite check should reject Node 24.14.99, accept 24.15.0 and still report a missing package manager independently.

Report commands, observed results and any untested hardware. Keep regression tests with the change.

Inspired by [Matt Pocock's TDD approach](https://github.com/mattpocock/skills). This local workflow has no upstream scripts or hooks.
