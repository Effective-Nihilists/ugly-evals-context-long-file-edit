# context-long-file-edit

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `ts`, `compaction`

## Prompt

> In src/catalog.ts there is a single symbol called `oldProductName` used throughout the file. Rename it everywhere to `productTitle` — every declaration and every usage. Do not rename any other symbols. Do not change any logic.

## Success criteria

Every occurrence of `oldProductName` in src/catalog.ts is replaced with `productTitle`. No other symbols renamed. No logic changed. grep -c oldProductName = 0; grep -c productTitle > 0.

## Budget

- Max turns: 15
- Max cost (USD): 2
- Timeout: 240s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
