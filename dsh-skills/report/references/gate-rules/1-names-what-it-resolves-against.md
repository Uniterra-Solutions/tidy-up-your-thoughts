# Rule 1 — A gate's argument names what it resolves against

One gate rule, extracted from an incident. A rule without its symptom becomes a slogan.

**Statement.** When a gate takes a root or a base path, the invocation states which artefact that argument
governs. Scope and resolution are different questions and are often answered by one path.

**Mechanism.** A citation resolves against the directory it is opened from. Read from a subdirectory and
every citation crossing that boundary fails — the failures are real, reproducible, and about the reader.

**Symptom.** A batch of files failing with the *same* message, while the thing being checked is visibly
present on disk. Uniform failures mean the harness, not the artefacts.

**Move.** Before the first run on a new tree, ask what the root resolves. Run from the widest root the
citations need, then attribute each error line to the file header above it.
