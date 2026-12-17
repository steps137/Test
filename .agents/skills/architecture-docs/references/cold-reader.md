# Cold-reader execution contract

For complex stateful/asynchronous/rendering/storage/performance-sensitive subsystems, explain ONE important operation: trigger → components/interfaces → state change → user/persistent result, plus one material failure path. When relevant show resource owner, creation/release/reuse, actual cache/invalidation, repeated computations and security/responsiveness boundaries. Link current source, focused tests and contracts; distinguish implemented/tested/unknown/planned. A file list is navigation, not an explanation. A cache claim without implementation evidence is a finding, never a fact. A simple stateless utility can use a short text example and needs no heavy diagram.

Use the existing 4–6 cold-reader question budget; replace 1–2 questions with “how does this action execute?” and “what happens on failure/resource invalidation?”. No second mandatory full audit after every TASK. The reader answers without historical TASK REPORTs, records gaps by source/evidence and respects ordinary delta maintenance. A dedicated module page can hold lifecycle details while the original index stays a short navigation page.

Keep two results separate: can the reader explain the operation/failure from the
current page, and do sampled important claims match the selected source/config/tests?
Fluent prose and working links cannot establish the latter. Report explanation
gaps separately from source contradictions, with claim, revision and evidence.
Conflicting “current” states, required behavior recoverable only from TASK/REPORT,
and a material source contradiction are findings. A TASK number or historical
path alone is not a finding.

Rejected: “Current export writes `account_id` from the request. TASK_7 adds an
outbox. Current export writes directly to the network; see REPORT_7 for retries.”
Even with valid links the current path/failure is unclear; if source reads
`customer_id` from storage, the field/source claim is separately wrong.

Accepted, with matching source/config: “Export reads `customer_id` from storage,
commits an outbox item, then a sender posts it and records acknowledgement. On
timeout it stays pending for retry. The published build uses this path; the direct
sender is retained for rollback; batching is planned. TASK_7 records the change.”
The action/failure is understandable; a separate sample must still check the
field, commit and timeout claims against the chosen source.
