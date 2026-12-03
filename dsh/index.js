/**
 * tidy-up-your-thoughts skill provider for DeepSeek Harness (dsh).
 *
 * `dsh-skills/` is a generated mirror of the repo's `skills/` tree
 * (scripts/build-agent-plugin.py); `core/dsh_provider.mjs` holds the shared discovery
 * logic. This module only supplies the package-specific directory, prefix and rank.
 *
 * The provider registers at `BUNDLED_SKILL_RANK`, so a skill of the same name that the user dropped into
 * `<DSH_HOME>/skills` (rank 400) wins over this package: an override stays possible without uninstalling.
 */

import { fileURLToPath } from 'node:url'
import { createProvider } from '../core/dsh_provider.mjs'

const provider = createProvider({
  skillsDir: fileURLToPath(new URL('../dsh-skills/', import.meta.url)),
  prefix: 'tidy-up-your-thoughts-',
  providerName: 'tidy-up-your-thoughts',
  rank: 600,
})

/** Cordis plugin name. */
export const name = 'tidy-up-your-thoughts-skills'
/** The skill registry the provider registers against. */
export const inject = ['skills']

/**
 * Register the provider on the host skill registry.
 * @param ctx - the cordis context carrying `ctx.skills`
 */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}
