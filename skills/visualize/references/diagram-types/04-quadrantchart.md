# ``quadrantChart`` — the trade-off, as a space

Diagram type 4 of eight, in the stable tier.

**Choose it when** the summary ranks options against two criteria that pull against each other. The
reader needs to see *position*, not sequence. Two axes, no more.

```mermaid
%% source: summary.md 詞的用法 (成本, 覆蓋)
quadrantChart
  title 兩個方向的取捨
  x-axis 成本低 --> 成本高
  y-axis 覆蓋窄 --> 覆蓋寬
  quadrant-1 值得做
  quadrant-2 現在做
  quadrant-3 不做
  quadrant-4 觀察
  "賣給第二種客戶": [0.35, 0.8]
  "深化第一批客戶": [0.15, 0.35]
  "兩者同時": [0.8, 0.9]
```

**Pitfalls.** The axes must be the criteria the summary actually uses; inventing a plausible second
axis adds a judgement the user never made. Point coordinates are the agent's placement — say so in
the caption, or omit the chart. Quote point names containing spaces.
