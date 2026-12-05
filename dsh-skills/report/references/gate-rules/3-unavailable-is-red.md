# Rule 3 — "The tool is not available" is a red gate, not a pass

One gate rule, extracted from an incident. A rule without its symptom becomes a slogan.

**Statement.** A gate that could not run has not passed. Either provide an entry point that runs in this
environment, or record the gate as not executed and the artefact as unverified through it.

**Mechanism.** Environment failures arrive in the voice of environment facts ("no chromium here"),
which is exactly the voice of a legitimate constraint. Green gates from other checks then cover the gap
by adjacency: three greens and one abstention read as a pass.

**Symptom.** The words "lint only", "not rendered", "unavailable in this environment" in a report, next
to an artefact that was accepted. Or a tool failing for everyone in one environment with a message that
reads as a missing capability.

**Move.** Provide the invocation that carries the environment's requirement — the flag, the config, the
pinned version — and record "could not run" as unverified rather than as passed: name the missing
capability and state which artefact is therefore unchecked.
