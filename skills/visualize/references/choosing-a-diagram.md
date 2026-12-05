# Reading this set as a whole

Eight types, and the summary line each answers. Nothing outside this table is needed for a thought summary.

| The summary says… | The reader must… | Type |
| --- | --- | --- |
| these things belong to this thing | hold the shape | `mindmap` |
| this follows from that | walk the chain | `flowchart TD` |
| if this, then that | see the fork | `flowchart` + decisions |
| these options differ on two criteria | see the position | `quadrantChart` |
| the thinking changed | see the order | `timeline` |
| several actors, one sequence | see who moves first | `sequenceDiagram` |
| it is now in one of n conditions | see what may come next | `stateDiagram-v2` |
| the whole divides into shares | see proportion | `pie` |

Nothing outside this table is needed for a thought summary. `erDiagram` and `classDiagram` describe
stored shapes and code types, which a summary does not contain; `gantt` schedules work, which the
summary deliberately does not become.

## Syntax that bites, in these types specifically

| Symptom | Cause | Form |
| --- | --- | --- |
| whole block rejected | an unbalanced `end` in `flowchart`, `alt` in `sequenceDiagram` | count them |
| label truncated at a bracket | `(`, `[`, `]`, `:`, `|` unquoted | `A["成本 (低)"]` |
| mindmap in the wrong shape | indentation drift | every child indents exactly one level |
| quadrant points swapped | coordinates are `[x, y]` with x first | `"name": [0.2, 0.9]` = low x, high y |
| state names collide | two states with the same text | `state "未決定" as s1` |
| timeline rows merge | a colon inside a field | keep fields colon-free, or quote the row |
| renderer reports nothing, file absent | older renderer rejects the type | stay in the stable tier |
