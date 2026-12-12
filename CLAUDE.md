## graphify

This project has a graphify knowledge graph at .graphify/.

Rules:
- For codebase or architecture questions, when `.graphify/graph.json` exists, first run `graphify query "<question>"` (or `graphify path "<A>" "<B>"` / `graphify explain "<concept>"`); these return a scoped subgraph, usually much smaller than `GRAPH_REPORT.md` or raw grep output
- If .graphify/wiki/index.md exists, navigate it instead of reading raw files
- If .graphify/graph.json is missing but graphify-out/graph.json exists, run `graphify migrate-state --dry-run` first; if tracked legacy artifacts are reported, ask before using the recommended `git mv -f graphify-out .graphify` and commit message
- If .graphify/needs_update exists or .graphify/branch.json has stale=true, warn before relying on semantic results and run /graphify . --update when appropriate
- Before proposing or committing .graphify artifacts, run `graphify portable-check .graphify`; commit-safe graph artifacts must use repo-relative paths, and never commit .graphify/branch.json, .graphify/worktree.json, .graphify/needs_update, or .graphify/cache/. If a repo already tracks any of them, first add them to .gitignore, then propose `git rm --cached .graphify/branch.json .graphify/worktree.json .graphify/needs_update` and `git rm -r --cached .graphify/cache`; never mutate git state without asking
- Before deep graph traversal, prefer `graphify summary --graph .graphify/graph.json` for compact first-hop orientation
- For review impact on changed files, use `graphify review-delta --graph .graphify/graph.json` instead of generic traversal
- Read `.graphify/GRAPH_REPORT.md` only for broad architecture review or when `query` / `path` / `explain` do not surface enough context
- After modifying code files, run `graphify update . --no-description --no-label` (the global @sentropic/graphify binary, not `npx graphify`). A full rebuild takes about 20 seconds. Scope `auto` means committed files only. Community names live in `.graphify/.graphify_labels.json`; rerun `graphify label .` after an update to keep them.
- The graph also holds git commits (ON_BRANCH / PARENT_OF / MODIFIES edges). Commit messages are the quickest way to answer "why is it like this?"
- Node descriptions were skipped on purpose; community names were written by hand.

## Where the graph lives
- `main` stays identical to upstream: `.graphify/`, `.graphifyignore`, `CLAUDE.md` and `.claude/` are excluded in `.git/info/exclude`. Never commit them on a contribution branch.
- A copy of the graph is kept on the fork branch `graphify-context` (origin = noor-ulhassan/DecodeBox). After a fresh clone: `git fetch origin graphify-context && git checkout origin/graphify-context -- .graphify .graphifyignore CLAUDE.md .claude && git reset -q`, then `graphify update . --no-description --no-label` to rebuild local state.
- Remotes: `origin` = the fork, `upstream` = OWASP/DecodeBox. Contribution branches start from `upstream/main`.

## The project in short
OWASP DecodeBox (Incubator, Apache-2.0, React 19 + TypeScript + Vite + Zustand + Tailwind 4, Vitest). A browser-only workbench that identifies unknown encoded data, explains why, and turns the decode steps into editable recipes. Lead maintainer and sole CODEOWNER: @m4sh-wacker. Live at decodebox.owasp.org; docs portal (Rspress) in `docs/`; JS SDK published from `src/sdk`.
- `src/engine/operations/` — the operation catalogue (~100 files: encodings, ciphers, hashes, compression, binary formats). Contract in `operations/types.ts` (`Operation`, `arg()`), registry in `operations/index.ts` (`getOperation()`). Errors: `OperationError` in `src/engine/types.ts`.
- `src/engine/core/` — byte helpers (`asBytes`, `bytesToLatin1`), recipe `bake.ts` engine (fork/merge/registers), recipe text parsing.
- `src/engine/detection/` — the heuristics (`detect.ts`, `embedded.ts`, `autoDecode.ts`, `explore.ts`, entropy, signatures, artefacts). CODEOWNERS says every change here is read carefully; criteria must be conservative.
- `src/engine/analysis/`, `ctf/`, `runtime/`, `worker/` — explanation text, chain summaries, CTF flag search/hints, platform providers (browser, GraalJS), web-worker offload.
- `src/components/`, `src/store/`, `src/hooks/`, `src/i18n/` — UI panes (input, operations, result, CTF), Zustand `useStore`, saved recipes, hotkeys, i18n map.
- `src/sdk/` + `scripts/` — SDK build, integrity checks, release/Pages publishing.
- Tests sit next to code (`*.test.ts`), plus `operations.verified.test.ts` (reference vectors), `properties.test.ts` (property tests), `detection.redos.test.ts`.

## Contribution rules from the repo (PR template)
- `npm run lint`, `typecheck`, `test`, `build` must pass. Add a test that fails before the fix.
- No `any`, no `eval`/`new Function`/`innerHTML`, no new runtime dependency without an issue first.
- User-facing strings go through i18n; logical CSS (RTL-safe); keyboard + ARIA; malformed/hostile input must not crash or hang the tab.
- New operations: stable kebab-case id + aliases, declared args, vectors for normal/edge/malformed, conservative detection.
- Conventional Commit PR titles (squash-merged, Release Please). Issue templates: bug_report, detection_issue, feature_request, new_operation.

## How to judge a possible issue (the user's rule)
1. Reproduce it with real input and real output (in the app or via a Vitest case).
2. Ask why it happens: find the code path (graphify query/path/explain), then the commits and PRs that shaped it.
3. Ask whether it is intended: README, docs/content, CHANGELOG.md, closed issues, maintainer comments.
4. Check it is not already known: open and closed issues and PRs.
5. Only then sort it: real bug / intended / out of scope / already tracked, with evidence. One issue at a time, in the user's own words.
