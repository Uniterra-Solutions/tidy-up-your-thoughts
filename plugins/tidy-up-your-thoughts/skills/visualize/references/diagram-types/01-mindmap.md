# ``mindmap`` — what the thing is made of

Diagram type 1 of eight, in the stable tier.

**Choose it when** the summary has sections, branches and sub-branches: the reader needs the shape of
the whole, not the order of anything. It is the default first diagram.

**Do not choose it when** an edge would mean "therefore" or "if". A mindmap has no arrows for good
reason; forcing causality into it produces a tree that claims a logic it does not have.

```mermaid
%% source: summary.md 現在確立的 / 尚未確立的 / 詞的用法
mindmap
  root((賣給第二種客戶))
    現在確立的
      第一批客戶
        付錢的人
        使用的人
        兩者是同一個
    尚未確立的
      誰簽合約
      誰承擔交付責任
    疑慮
      第二種客戶
        付錢的人與使用的人分離
```

**Pitfalls.** Indentation *is* the hierarchy — one stray space re-parents a branch. `root((…))` sets a
circle; a plain `root` makes a rounded box. Keep every node under ~10 characters, or the layout
sprawls into an unreadable fan.
