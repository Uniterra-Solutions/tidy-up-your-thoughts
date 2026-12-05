# `flowchart` with decisions — where the judgement forks

Diagram type 3 of eight, in the stable tier.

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
