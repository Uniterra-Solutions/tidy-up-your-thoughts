# Gate discipline — five rules from five incidents

Every skill in this plugin ends in gates: a citation opened at its own line, a graph rendered, a diff
read against the unit that owns it, an index compared with the tree. A gate is a command run in the turn
or a reading recorded in the report — never a script the skill ships — and a green result is evidence
only while the gate could have gone red for the right reason.

These five rules were extracted from AP-001 to AP-005 in `docs/retro/`. Each names the mechanism, the
observable symptom, and the move that prevents it. Read the four lines of a rule before quoting it; the
rule without its symptom becomes a slogan.

| Rule | File | The symptom it names |
| --- | --- | --- |
| 1 — A gate's argument names what it resolves against | `gate-rules/1-names-what-it-resolves-against.md` | a batch of uniform failures while the artefact is visibly present |
| 2 — When two gates disagree, the rule is wrong | `gate-rules/2-two-gates-disagree.md` | exception clauses multiplying round after round |
| 3 — "The tool is not available" is a red gate | `gate-rules/3-unavailable-is-red.md` | "lint only" beside an accepted artefact |
| 4 — A derived list is a hint | `gate-rules/4-derived-list-is-a-hint.md` | "unchanged" reported for an item whose count is non-zero |
| 5 — A deletion sweeps every tracked file type | `gate-rules/5-deletion-sweeps.md` | an unrelated tool failing after a deletion |

## Related knowledge

- `before-trusting-a-green-run.md` — five questions asked of a run whose gates came back green.
