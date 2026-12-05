# ``stateDiagram-v2`` — which state the decision is in

Diagram type 7 of eight, in the stable tier.

**Choose it when** the summary describes something that moves between discrete conditions and the
question is "what may happen next from here".

```mermaid
%% source: summary.md 尚未確立的 (未決定/暫停) 
stateDiagram-v2
  [*] --> 未決定
  未決定 --> 有疑慮: 弄清付錢與使用分離
  有疑慮 --> 暫停: 簽約人無法確定
  有疑慮 --> 可談: 簽約人是使用者
  暫停 --> 未決定: 第二批客戶出現
  可談 --> [*]: 合約成立
```

**Pitfalls.** Transitions carry the trigger after `:`; a bare `A --> B` names no cause. Terminal
states need `--> [*]`, otherwise the graph reads as if the process continues.
