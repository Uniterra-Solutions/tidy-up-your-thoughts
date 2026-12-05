# Mermaid templates for a thought summary

Eight types, each rendered with mermaid-cli (v11/v12) before being written here: a template that did
not render is not in this file. All eight sit in the **stable tier** — they survive GitHub, GitLab,
VS Code and Obsidian, which matters because a summary gets pasted into documents.

Every block is worked on the same sample topic so the set can be read as one whole:

> 主題：是否把現有服務賣給第二種客戶。已確立：第一批客戶付錢也用；疑慮：第二種客戶的使用者與付錢
> 的人不是同一個。未確立：誰簽合約。

Two habits are baked into every block and are not optional:

- the first line is `%% source:` naming the summary lines the diagram rests on — the render script
  fails a file without it, because a diagram with no source is an invented diagram;
- label vocabulary is copied from the summary's 「詞的用法」 section, never replaced with a synonym
  the user did not use.

| # | Type | File |
| --- | --- | --- |
| 1 | `mindmap` — what the thing is made of | `diagram-types/01-mindmap.md` |
| 2 | `flowchart TD` — the argument, step by step | `diagram-types/02-flowchart-argument.md` |
| 3 | `flowchart` with decisions — where the judgement forks | `diagram-types/03-flowchart-decisions.md` |
| 4 | `quadrantChart` — the trade-off, as a space | `diagram-types/04-quadrantchart.md` |
| 5 | `timeline` — how the thought moved | `diagram-types/05-timeline.md` |
| 6 | `sequenceDiagram` — who does what, in what order | `diagram-types/06-sequencediagram.md` |
| 7 | `stateDiagram-v2` — which state the decision is in | `diagram-types/07-statediagram.md` |
| 8 | `pie` — how the whole divides | `diagram-types/08-pie.md` |

## Related knowledge

- `choosing-a-diagram.md` — the summary line each type answers.
- `syntax-pitfalls.md` — the syntax that bites, by symptom.
