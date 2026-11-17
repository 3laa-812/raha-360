# 13 · Agent playbook

How to work on phase 1 without asking questions. Read this after the README.

## Order of reading

1. [README](README.md): scope, routes, decisions
2. [10 · Technical decisions](10-technical-decisions.md): why the code looks the way it does
3. [11 · Implementation plan](11-implementation-plan.md): the steps you will execute
4. The screen spec for the step you are on (01 to 05), plus [06](06-shared-components.md) and [00](00-design-tokens.md)
5. [12 · Testing](12-testing-and-environments.md) before your first commit

## Working agreement

- Do the steps in order. Commit after each. Run `npm run check` before every commit.
- **Figma wins.** If a document and Figma disagree, Figma is right: update the document in the same commit.
- Do not change behaviour (routing, validation, session, RBAC). It is tested. If a test must change, say why in the commit message.
- Do not run `--update-snapshots` against Figma baselines.
- Anything not in Figma is **derived**. Keep it small, mark it in the code with a comment, and list it in the PR.
- Do not add dependencies beyond those in [10](10-technical-decisions.md#installed-versions) without a reason in the PR.
- Never put secrets, real phone numbers or real emails in code, tests or URLs.

## Reading Figma

The Figma connector provides these tools (names may be prefixed in your client):

| Need                      | Tool                                                                 | Notes                                                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| List frames and sizes     | `get_metadata` with the page node (`404:1512` doctor, `408:2` admin) | Output is large; save it to a file and search it                                                                                                          |
| Exact styles of one frame | `get_design_context` with the frame node                             | Read the design-to-code guidance first (`get_figma_skill`, `skill://figma/figma-design-to-code/SKILL.md`). Pass `excludeScreenshot` after the first call. |
| Image of a frame          | `get_screenshot`                                                     | Use it for visual baselines                                                                                                                               |
| Download an icon or image | `download_assets`                                                    | Asset URLs expire after about 7 days                                                                                                                      |
| Design tokens             | `get_variable_defs`                                                  | Returns nothing for this file: no variables are defined                                                                                                   |

Frame IDs are in the README. Node IDs for every icon are in [08 · Icons](08-localization-rtl.md#icons).

**Rate limits.** The Starter plan has a tool-call limit, and it was hit once during this project. Batch your reads: one `get_metadata` per page, one `get_design_context` per frame, then export assets and screenshots in the same session.
If you are blocked, the uploaded `doctor.zip` and `admin.zip` PNG exports are a fallback for **visual reference only**; do not take measurements from them, because they are scaled.

## Reading the generated Figma code

`get_design_context` returns React with Tailwind classes. Treat it as a measurement source, not as code to paste:

- Its absolute positions (`left-[…]`, `top-[…]`) describe the frame, not a responsive layout. Use the spec tables.
- Its colours and sizes are exact. Use them.
- "Right" in the Arabic frames means inline-start; flip to logical properties.
- It uses temporary image URLs. Never commit them.

## Conventions

| Topic      | Rule                                                                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language   | TypeScript strict. No `any` without a comment.                                                                                                    |
| Styling    | Tailwind with logical properties (`ps-`, `pe-`, `start-`, `end-`). Exact pixels via arbitrary values. Auth colours only through `auth-*` classes. |
| Strings    | Every user-facing string comes from `messages/<locale>/<namespace>.json`. Arabic from Figma verbatim; English is a proposal.                      |
| Components | Plain function components; props typed; no `forwardRef` (React 19).                                                                               |
| Data       | Components call hooks, hooks call services, services call `src/lib/api/http.ts`. Never `fetch` in a component.                                    |
| Errors     | API errors are codes mapped to translated text.                                                                                                   |
| Files      | Kebab-case file names. One component per file. Tests beside the code (`*.test.ts`) or under `tests/`.                                             |
| Commits    | `S4: auth primitives and layouts`, one per plan step                                                                                              |

## Definition of done for the phase

1. Steps S0 to S14 complete.
2. `npm run check`, `npm run e2e`, `npm run e2e:layout`, `npm run e2e:visual` are green. The layout spec shows **0 of 38** failing.
3. Every checklist in docs 01 to 05 is ticked.
4. All 15 flow checks in [09](09-qa-and-gap-audit.md#4-flow-checks-functional) pass by hand in Arabic and English.
5. Every placeholder icon is replaced, or listed in the PR with a reason.
6. Decisions D1 to D5 are recorded in the README.
7. The PR lists: derived behaviour added, open design questions, and anything that differs from Figma and why.

## Report template

```
Step: S<n> <title>
Done: <what changed, files>
Verified: <commands run and results>
Layout spec: <n> of 38 failing (was <m>)
Derived (not in Figma): <list>
Questions for design: <list>
Next: S<n+1>
```

## Questions to raise instead of guessing

- Any value that Figma does not show and that changes how a screen looks (states, breakpoints, dark mode).
- The arrow direction in RTL (back link and button arrow are drawn pointing right).
- Whether the empty "abstract medical pattern" layer on the doctor login should ship.
- A clean export of the forgot-password background image (the current one has baked-in text).
- Contrast: four design colours fall below 4.5:1 (see [00](00-design-tokens.md#accessibility-notes-on-the-design-itself)).
