# Syntax that bites, in these types specifically

Each row is a symptom observed on a real render, its cause, and the form that avoids it.

| Symptom | Cause | Form |
| --- | --- | --- |
| whole block rejected | an unbalanced `end` in `flowchart`, `alt` in `sequenceDiagram` | count them |
| label truncated at a bracket | `(`, `[`, `]`, `:`, `|` unquoted | `A["成本 (低)"]` |
| mindmap in the wrong shape | indentation drift | every child indents exactly one level |
| quadrant points swapped | coordinates are `[x, y]` with x first | `"name": [0.2, 0.9]` = low x, high y |
| state names collide | two states with the same text | `state "未決定" as s1` |
| timeline rows merge | a colon inside a field | keep fields colon-free, or quote the row |
| renderer reports nothing, file absent | older renderer rejects the type | stay in the stable tier |
