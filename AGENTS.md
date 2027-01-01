# Kodenv

Kodenv is a TypeScript library for validating environment variables with Standard Schema. Read [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, AI-use expectations, and pull request guidance.

## Commands

- Use the Vite+ CLI (`vp`) from the repository root. Install dependencies with `vp install` if they are missing.
- Run the build and checks in [Development setup](./CONTRIBUTING.md#development-setup) before handing off code changes. For a focused package check, run `vp run @kodenv/core#check`.

## Repository map

- [`apps/core/src/index.ts`](./apps/core/src/index.ts) is the `@kodenv/core` entrypoint and implements `createEnv`.
- [`apps/core/src/types.ts`](./apps/core/src/types.ts) defines the schema, options, and inferred output types. [`apps/core/src/utils.ts`](./apps/core/src/utils.ts) handles string coercion.
- [`apps/core/vite.config.ts`](./apps/core/vite.config.ts) configures the package build and generated exports. [`scripts/tegami.ts`](./scripts/tegami.ts) configures releases.

## Implementation conventions

- Keep `createEnv` synchronous and validator-agnostic. Use Standard Schema so consumers can choose their validator, and preserve each field’s inferred output type.
- Keep validation diagnostics focused on variable names. Use synthetic values or an explicit `source` when checking behavior; never log actual environment values or commit local `.env` files.
- Define shared dependency versions in the [pnpm catalog](./pnpm-workspace.yaml) and reference them with `catalog:` in package manifests. Follow the root [Vite+ configuration](./vite.config.ts) for formatting and linting.
