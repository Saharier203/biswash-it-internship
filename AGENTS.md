# AGENTS.md - Instructions for Future OpenCode Sessions

## Before Starting Any New Task

1. Read AGENTS.md.
2. Read docs/PROJECT_OVERVIEW.md.
3. Read docs/CURRENT_ARCHITECTURE.md.
4. Read docs/IMPLEMENTATION_ROADMAP.md.
5. Read docs/SESSION_HANDOFF.md.
6. Read any additional document relevant to the requested task.
7. Inspect the relevant source files before editing.

## Documentation Verification

- Do not assume documentation is always correct. Verify relevant implementation details against actual source code.
- If code and documentation disagree:
  - Identify the discrepancy.
  - Determine the actual behavior from source code.
  - Update the documentation after confirmation.
  - Never silently invent missing details.

## Git Requirements

- Do not commit, push or publish anything without explicit permission.
- Keep documentation inside the project repository so it can be version-controlled with the code.

## After Every Implementation Chunk

Before reporting completion:

1. Update IMPLEMENTATION_ROADMAP.md.
2. Update SESSION_HANDOFF.md.
3. Update API_CONTRACTS.md if APIs changed.
4. Update DATABASE_DESIGN.md if database schemas changed.
5. Update ENVIRONMENT_VARIABLES.md if configuration changed.
6. Update TECHNICAL_DECISIONS.md if a technical decision was made.
7. Update TESTING_GUIDELINES.md if test procedures changed.

## Keep Documentation Consistent

- Keep documentation consistent with the actual code.
- Update documentation whenever code changes.