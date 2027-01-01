# Contributing to Kodenv

Thanks for contributing to Kodenv, a TypeScript library for validating environment variables with Standard Schema.

## Using AI

You can use AI to explore the codebase, investigate errors, brainstorm approaches, or draft code and tests. You are responsible for the contribution and should be able to explain how it works and why it fits the project.

### Write your PR description yourself

Explain the problem, your approach, trade-offs, and verification results in your own words. You can use AI to proofread a draft, but verify every claim before posting. Apply the same care to issue reports and review replies.

### Review and verify AI-assisted work

- Check assumptions against the code and project conventions.
- Read the full diff and remove anything incorrect, unnecessary, or outside the scope of the change.
- Review generated tests to make sure they exercise the intended behavior, and run the relevant checks yourself.

## Development setup

Install the global Vite+ CLI (`vp`) using the [Vite+ installation guide](https://viteplus.dev/guide/). Kodenv requires Node.js 22.18.0 or newer and pins the workspace’s pnpm version in `package.json`.

```sh
git clone https://github.com/phi-industries/kodenv.git
cd kodenv
vp install
```

Build the workspace before running the checks:

```sh
vp run build
vp check
```

`vp check` checks formatting, lint, and types. The `vp run ready` shortcut currently stops because no workspace package defines a `test` script. Run the build and checks separately until a test task is available.

## Repository layout

- [`apps/core`](./apps/core): `@kodenv/core`, the published package that implements `createEnv`.
- [`vite.config.ts`](./vite.config.ts): workspace formatting, lint, and task settings.
- [`scripts/tegami.ts`](./scripts/tegami.ts): release configuration.

## Submitting a pull request

Open an issue first for substantial features or changes to public behavior so maintainers can discuss the approach. Small fixes and documentation improvements can go straight to a PR.

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages and PR titles. The format is `type(scope): description`, with an optional scope. For example:

```text
fix(core): preserve validation issue paths
docs: clarify development setup
```

Mark breaking changes with `!` after the type or scope, or use a `BREAKING CHANGE:` footer.

Before opening a PR, review the diff for unrelated changes, update tests and docs where appropriate, and run the development checks above. In the PR description, explain the problem and solution, report the checks you ran or could not run, and link related issues. Use `Closes #123` when the PR resolves an issue.
