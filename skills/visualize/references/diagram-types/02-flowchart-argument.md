# ``flowchart TD`` — the argument, step by step

Diagram type 2 of eight, in the stable tier.

**Choose it when** the summary contains a claim and the warrant under it, plus the observation that
would break it. The reader needs to walk the chain and see where it stops.

This is the diagram that carries the writing rule from `brainstorming`: the negative conclusion sits
at the end of a constructed chain, never at the start.

```mermaid
%% source: summary.md 現在確立的 (判準), 尚未確立的 (第一批客戶的來源)
flowchart TD
  C["主張：第二種客戶值得爭取"]
  W["憑據：第一批客戶的採用曲線在三個月內翻倍"]
  O["觀察：第二批客戶的簽約人是財務部門，不是使用者"]
  X["warrant 落空：採用曲線描述使用者，簽約描述財務"]
  R["結論：在簽約人未確定前，這個主張不成立"]
  C --> W --> O --> X --> R
  classDef open stroke-dasharray: 5 5,stroke:#b45309,color:#92400e,fill:#fffbeb
  class O open
```

**Pitfalls.** ```` ```mermaid ```` inside a `%%`-commented line breaks the block — keep comments on
their own line. A label holding any of `( ) [ ] { } : |` needs the whole label in double quotes. Four
to seven nodes is the useful range; a chain of twelve is a paragraph wearing boxes.

---

## 3. `flowchart` with decisions — where the judgement forks

**Choose it when** the summary names conditions: 「如果 A，就 B」, 「只有在 C 成立時才算」. The reader
needs the fork, not the reasoning behind it.

```mermaid
%% source: summary.md 尚未確立的 (誰簽合約)
flowchart LR
  S(["第二種客戶找上門"])
  Q1{"簽約人是不是使用者？"}
  Q2{"交付責任有人承擔嗎？"}
  A1["可以談，條件是使用者簽約"]
  A2["先暫停"]
  S --> Q1
  Q1 -- "是" --> A1
  Q1 -- "否" --> Q2
  Q2 -- "有" --> A1
  Q2 -- "沒有" --> A2
  classDef open stroke-dasharray: 5 5,stroke:#b45309,color:#92400e,fill:#fffbeb
  class Q1,Q2 open
```

**Pitfalls.** Every edge out of a diamond carries its outcome (`是` / `否` / the actual condition);
an unlabelled edge out of a decision is a branch the reader cannot follow. Diamonds multiply badly —
past three, the diagram is a truth table and a table is the right form.
