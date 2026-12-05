# Rule 4 — A derived list is a hint; the source it was derived from is the record

One gate rule, extracted from an incident. A rule without its symptom becomes a slogan.

**Statement.** Any list derived from a larger fact (a diff, a log, an audit output) is a hint. The brief
names the command that produces the larger fact, and requires the discrepancy to be reported.

**Mechanism.** The list is derived from a range, and a range can be short. The consumer cannot tell a
short list from a quiet window, so it concludes nothing happened — the cheapest possible failure, since
it produces no error at all.

**Symptom.** A worker reporting "unchanged" for an item whose stated count is non-zero, or a brief whose
only reading instruction is the list itself.

**Move.** One line in the brief: the hint, then the authoritative command, then "if they disagree,
report and work from the source". Put the command first in the read order, not the list.
