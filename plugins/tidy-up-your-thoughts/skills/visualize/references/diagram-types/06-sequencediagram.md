# ``sequenceDiagram`` — who does what, in what order

Diagram type 6 of eight, in the stable tier.

**Choose it when** the summary has more than one actor and the order of their actions decides the
outcome: 「客戶 A 先確認，供應方才報價」.

```mermaid
%% source: summary.md 尚未確立的 (誰簽合約) + 詞的用法 (使用者)
sequenceDiagram
  autonumber
  participant U as 使用者
  participant B as 財務部門
  participant V as 我方
  U->>V: 提出需求
  V-->>U: 說明範圍
  U->>B: 轉交採購
  B->>V: 要求報價與合約主體
  Note over B,V: 合約主體在這一步才出現
  alt 財務簽約
    V-->>B: 合約
  else 使用者簽約
    B-->>V: 退回
  end
```

**Pitfalls.** `participant X as 名稱` is required to avoid the box being the raw id. `alt/else/end`
must be balanced or the whole block fails. A sequence diagram of one actor is a flowchart.
