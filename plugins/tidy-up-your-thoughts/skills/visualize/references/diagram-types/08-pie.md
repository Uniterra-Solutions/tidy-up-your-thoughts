# ``pie`` — how the whole divides

Diagram type 8 of eight, in the stable tier.

**Choose it when** the summary says what proportion of something goes where — attention, revenue,
effort. One dimension only; the reader needs shares, not sequence.

```mermaid
%% source: summary.md 現在確立的 (第一批客戶的比重)
pie showData
  title 這個月注意力的分配
  "第一批客戶" : 60
  "第二種客戶" : 25
  "未分類" : 15
```

**Pitfalls.** `pie` cannot show change over time or comparison across two wholes — that is two pies
or a bar chart, and a bar chart is not in the stable tier. Percentages must be numbers the record
holds; an "about a third" turned into `33` is an invented figure.

---
