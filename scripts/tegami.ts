import { tegami } from 'tegami'
import { runCli } from 'tegami/cli'
import { github } from 'tegami/plugins/github'

const paper = tegami({
  groups: {
    kodenv: {
      syncBump: true,
    },
  },
  plugins: [
    github({
      repo: 'phi-industries/kodenv',
      versionPr: {
        base: 'main',
      },
    }),
  ],
  packages: {
    '@kodenv/core': {
      group: 'kodenv',
    },
  },
})

await runCli(paper)
