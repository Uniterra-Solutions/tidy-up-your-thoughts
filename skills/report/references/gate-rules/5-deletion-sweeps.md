# Rule 5 — A deletion sweeps every tracked file type, and protects what other tools read

One gate rule, extracted from an incident. A rule without its symptom becomes a slogan.

**Statement.** Before deleting a path, sweep all tracked files for references, and classify the hits:
links to rewrite, tools that read a file inside the path, transcripts to annotate. A file any tool reads
on every run is a production input and does not belong inside the thing being deleted.

**Mechanism.** "Reference" is defined by the consumer, not by the extension. A sweep scoped to the file
type being deleted finds the readers that look like the deleted thing and misses the readers that do not.

**Symptom.** After a deletion, an unrelated tool or gate fails on a missing file, and the error points at
the tool rather than at the deletion.

**Move.** Sweep without an extension filter, move consumed files to a stable home beside their consumer
before the deletion, rerun the consumer and record its output, then delete.

## Before trusting a green run

1. Which gates ran, and which could not run in this environment?
2. For each gate that ran: what would have made it red, and was that condition covered by a case that
   actually executed?
3. Does any gate's verdict rest on a list derived from a larger fact? If so, where is the source, and do
   the two agree?
4. Do any two gates constrain the same field? If so, where is the ownership sentence?
5. If something is being deleted, what reads it that does not look like a reader?

A run that cannot answer all five is a run with an unknown number of unverified artefacts.
