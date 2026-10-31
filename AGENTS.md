# Libre Website — Agent Skills

This project uses the [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) pack, installed under `.agents/` and `.opencode/`. Reusable workflows (skills), shared checklists (references), lifecycle slash commands, and specialist personas are all wired up and auto-discovered.

## Locations

| Asset | Path |
|-------|------|
| Skills | `.agents/skills/<name>/SKILL.md` |
| Shared checklists | `.agents/references/*.md` |
| Slash commands | `.opencode/commands/*.md`, mirrored to `.zcode/commands/*.md` for ZCode |
| Personas (subagents) | `.opencode/agents/*.md` |

## Core rules

- If a task matches a skill, load it with the `skill` tool before acting.
- Follow the skill workflow strictly — do not partially apply it.
- Never skip required steps (spec, plan, test) a skill demands.
- Every change clears the project-wide Definition of Done in `.agents/references/definition-of-done.md`.
- Commands are silent on success and announce on failure: justfile recipes echo nothing on success (see `set quiet` in the justfile) and fail loudly; slash commands give a concise result on success and surface failures prominently instead of burying them.

## Intent → skill mapping

- New feature / significant change → `spec-driven-development`, then `incremental-implementation` + `test-driven-development`
- New page, section, or visual work → `frontend-design`
- Component / UI engineering → `frontend-ui-engineering`
- Planning / breakdown → `planning-and-task-breakdown`
- Bug / failure / unexpected behavior → `debugging-and-error-recovery`
- Code review → `code-review-and-quality`
- Refactoring / simplification → `code-simplification`
- API or module boundary design → `api-and-interface-design`
- Browser-facing verification → `browser-testing-with-devtools`
- Security-sensitive input, auth, secrets, dependencies → `security-and-hardening`
- Performance requirements or suspected regressions → `performance-optimization`
- Making a change (always) → `git-workflow-and-versioning`

## Slash commands

`/spec`, `/plan`, `/build [auto]`, `/test`, `/review`, `/constraints`, `/code-simplify`, `/ship`, `/webperf`. Run `/ship` before merge for a parallel fan-out review. In ZCode the planning command is `/planning` — `/plan` is a reserved built-in there, so its mirror is renamed to `planning.md`; opencode keeps `/plan`.

## Personas

`code-reviewer`, `security-auditor`, `test-engineer`, `web-performance-auditor` — single-role subagents invoked by `/ship` / `/webperf` (or directly). **Personas do not invoke other personas**; orchestration belongs to slash commands and the main session (see `.agents/references/orchestration-patterns.md`).

## Docs

- A shipped feature ships its user doc: a README section or a `docs/` page, linked from the README.
- Committed docs never reference the gitignored `SPEC*.md`/`tasks/` artifacts — checklist rows and prose must be self-contained.

## Web project notes

- This is a React 18 + TypeScript site built with Vite, styled with Tailwind CSS and Emotion, animated with framer-motion, icons via lucide-react. Source lives in `src/`; `index.html` is the Vite entry.
- `just check` (lint + production build) is the verification gate — run it before a change counts as done. `just dev` serves the site for browser verification; load `browser-testing-with-devtools` when checking behavior in the browser.
- No test runner is configured yet. When one is added (vitest is the natural fit), a `just test` recipe joins `just check` and the TDD steps in `/build` become fully enforceable; until then, verify behavior in the browser and keep changes small.
- Dependency additions are deliberate: new `package.json` dependencies get a `security-and-hardening` pass (supply-chain risk) before landing.

## Spec & task artifacts (local working docs)

- `SPEC.md` is the master index: the capability map (module ids, dependency
  direction, build order) and per-module status. Per-module specs live at
  `SPEC-<module-id>.md`; per-module task chunks at `tasks/<module-id>.md`.
  Global aggregates: `tasks/plan.md` and `tasks/todo.md`.
- All of the above are local working artifacts, gitignored via `SPEC*.md`
  and `/tasks`. Never commit them.
- Module ids come from the capability map in `SPEC.md`, are chosen once, and
  are never renamed mid-initiative.
- Before implementing: read `SPEC.md` for orientation, then load the
  module's `SPEC-<id>.md` and `tasks/<id>.md` chunk. Never implement a
  module whose spec is not approved or whose chunk is not written.
- `/build` consumes the chunk files; see `.opencode/commands/build.md` (mirrored at `.zcode/commands/build.md`).
- PRs must copy the module's success criteria into the PR body, since
  reviewers cannot see the local spec files.

## File creation

Default to fewer, larger, cohesive files. File boundaries should follow
what changes together, not how much there is.

Extract a new file or subdirectory only when **all** of these are true:

- **The trigger has fired** — during a single feature or task, you keep
  editing unrelated sections of the same file.
- **One concept, one name** — the new unit maps to a concept you can name
  in a word or short phrase (`stringset`, `auth` — never `util`,
  `common`, `misc`), and the name works as a meaningful prefix for
  everything inside it.
- **It stands on its own** — its contents change together and don't need
  what they're being extracted from.

Before extracting, try in-file structure first: grouping related items
together, section comments, or narrowing scope often resolves the
discomfort without a new file.

Length alone is never a reason to split. Size is a lagging indicator —
it confirms a boundary you already noticed, it never creates one. The
typical failure mode: a long file becomes `utils`, `helpers`, and
`types` — same content, names that describe nothing, and every future
edit spans three files. When in doubt, don't extract; a long file is
cheaper to live with than a wrong boundary.

The bias runs in reverse too: sibling files that always change together
are merge candidates.

This guidance assumes module/namespace-oriented languages (Rust, Go,
JavaScript/TypeScript). It does not apply to frameworks that enforce
one-class-per-file patterns.
