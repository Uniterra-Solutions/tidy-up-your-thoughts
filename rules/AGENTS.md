# Tidy Up Your Thoughts plugin rules

These rules apply while the plugin is enabled.

## The chain

- `brainstorming` → `refine` → `visualize` → `tidy`; `diagnose` is the second entry point for a text in hand; `report` repairs the process itself.
- Load the skill that matches the request and follow its verification list. Do not skip a stage because the answer feels obvious.

## The record

- The chain writes to `~/thoughts/<topic_name>/`. Do not move or rename the topic folder; later stages read it.
- Quote the record, not your recollection of it. A claim without a section citation is not evidence.
- `report.md` states its topic sentence first, stays declarative, and uses negation only inside a rebuttal that builds the counter-argument in full. Verify domain terms against the instrument that defines them.

## One source of truth

- `skills/` is canonical; `dsh-skills/` and `plugins/tidy-up-your-thoughts/skills/` are generated.
- Never edit a generated mirror. Edit `skills/` and run `python3 scripts/build-agent-plugin.py`.
- `--check` must pass before a change is proposed as done.

## Host boundaries

- The plugin directory is read-only after install. Caches and health records go under `$PLUGIN_DATA`.
- Use the host's own tool names; the canonical text states outcomes.
- No secrets, telemetry or network calls are required.
