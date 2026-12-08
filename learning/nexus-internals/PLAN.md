# Learn to trace and debug Nexus AI

Eight sessions, 20–30 minutes each (about 3–4 hours total), delivered at your pace. Start at [the course home](index.html). The goal is to explain execution and locate failures, using the code as evidence.

## How a session works

1. Recall two ideas from earlier sessions (2–3 minutes; session 1 starts with predictions).
2. Read one short lesson, or two small related lessons (5–8 minutes).
3. Follow a named path through the repository (8–10 minutes).
4. Predict behavior, check the result, and explain it in your own words (5–8 minutes).

Later HTML lessons and specialized reference sheets are authored after reviewing your answers. This roadmap is complete; those adaptive lessons are intentionally not prewritten. Only demonstrated understanding is added to learning records.

## 1. Map one request

**Win:** distinguish the browser, API process, worker, and persisted state.

- Begin with [Where your request runs](lessons/0001-where-your-request-runs.html) and the [architecture/glossary reference](reference/architecture-and-glossary.html).
- Read [chat.py](../../backend/app/api/chat.py): `send_message`, `_stream`, `_frames`; [runs.py](../../backend/app/services/runs.py): `_launch`, `_drive`; [worker.py](../../backend/app/worker.py): `_job_loop`.
- Draw the ordinary chat path from memory. Label conversation, run, checkpoint, connection, and job.
- **Pass:** place routing and model orchestration in the API process; explain why a worker outage and a disconnected browser affect different work. Distinguish initiating a model call from the provider performing inference.

## 2. Stream an answer

**Win:** trace one piece of generated text into the live message bubble.

- Read [runs.py](../../backend/app/services/runs.py): `_drive`; [sse.py](../../backend/app/api/sse.py): `TokenEvent`, `frame`; [stream.ts](../../frontend/src/api/stream.ts): `SseParser`, `openStream`; [useChatRun.ts](../../frontend/src/features/chat/useChatRun.ts): token handling, batching, history refresh.
- Reassemble frames split at arbitrary network boundaries. Explain why an SSE `token` delta need not equal one tokenizer token, and why helper-model output is filtered.
- Diagnose “everything arrives at once” by separating provider streaming, backend event production, proxy buffering, client parsing, and React updates. Compare browser disconnect with the cancel endpoint.
- **Evidence:** [parser tests](../../frontend/src/api/stream.test.ts), [SSE payload tests](../../backend/tests/api/test_sse.py), [stream contract tests](../../backend/tests/contract/test_stream_contract.py).
- **Pass:** explain POST via `fetch`, frame boundaries, terminal events, and refetch after a lost connection without resending the message.
- **Reference to create:** SSE event/transport sheet. Primary external reading: MDN SSE and LangGraph streaming in `RESOURCES.md`.

## 3. Pause for human approval

**Win:** explain the two HTTP requests surrounding one approval.

- Read [approval.py](../../backend/app/graph/nodes/approval.py): `make_approval_node`; [runs.py](../../backend/app/services/runs.py): `_park`, `start_resume`; [chat.py](../../backend/app/api/chat.py): `resume_run`; [ApprovalCard.tsx](../../frontend/src/features/chat/ApprovalCard.tsx) and [useChatRun.ts](../../frontend/src/features/chat/useChatRun.ts).
- Trace checkpoint persistence → terminal interrupt event → conversation refetch/pending card → approve/edit/reject POST → `Command(resume=...)` → new SSE response. A resume reuses the graph thread and does not re-route the original request.
- Predict reload, expiry, stale decision, and invalid edited-argument behavior. Explain node re-execution and the danger of side effects before an interrupt.
- **Evidence:** [graph approval tests](../../backend/tests/graph/test_approval.py), [run approval tests](../../backend/tests/services/test_runs_approval.py), [card tests](../../frontend/src/features/chat/ApprovalCard.test.tsx).
- **Pass:** draw both connections and identify where approval state survives between them.
- **Reference to create:** approval lifecycle. Primary reading: LangGraph interrupts.

## 4. Choose an intent

**Win:** predict which pipeline will run and why.

- Read [routing prompt](../../backend/prompts/nexus.route.md), [commands.py](../../backend/app/graph/commands.py), [router.py](../../backend/app/graph/router.py): `classify`, `decide`, `clean_slots`, `make_router_node`; [builder.py](../../backend/app/graph/builder.py): graph entry and dispatch edges.
- Compare command routing with structured model output. Trace the last three user messages, previous intent, threshold, slot checks, timeout, unavailable/disabled pipeline, and fallback.
- Explain the parallel `router`/`load_context` branches and their join. Routing selects a graph path; it neither hands every request to the worker nor authorizes a side effect.
- **Evidence:** [router tests](../../backend/tests/graph/test_router.py), [run routing tests](../../backend/tests/services/test_runs_routing.py). Use scripted decisions for confidence/error cases; fake classification is not a measure of real model accuracy.
- **Pass:** predict a command, low-confidence decision, timeout, and disabled intent; point to the deciding branch.
- **Reference to create:** routing decision tree. Primary reading: ADR-0010 plus the implementation.

## 5. Hand work to the worker

**Win:** trace a durable job across the process boundary.

- Read [documents service](../../backend/app/services/documents.py): `DocumentsService.create`; [queue.py](../../backend/app/jobs/queue.py): `enqueue`, `claim`, `fail`; [worker.py](../../backend/app/worker.py): `_job_loop`; [handlers.py](../../backend/app/jobs/handlers.py): `render_document`; [document hooks](../../frontend/src/features/documents/api.ts).
- Trace the document row and job in one transaction, claim locking, handler dispatch, status update, and UI polling. Compare title/memory enqueues in `RunService._write_outcome` with PDF rendering.
- Predict duplicate enqueue, two competing workers, handler failure, lost heartbeat, and exhausted attempts. Separate idempotent enqueue from exactly-once side effects.
- **Evidence:** [queue tests](../../backend/tests/jobs/test_queue.py), [worker tests](../../backend/tests/jobs/test_worker_jobs.py), [render tests](../../backend/tests/jobs/test_render_document.py).
- **Pass:** diagnose a PDF stuck pending by distinguishing no job, unclaimed job, and failing handler. Explain why Celery is absent.
- **Reference to create:** job lifecycle. Primary reading: ADR-0007 and PostgreSQL locking.

## 6. Calculate actual cost

**Win:** reproduce the cost recorded for a run.

- Read [pricing.py](../../backend/app/llm/pricing.py): `usage_from_metadata`, `price_for`, `cost_usd`; [usage collector](../../backend/app/llm/usage.py); [runs.py](../../backend/app/services/runs.py): `_add_spend`; [job handlers](../../backend/app/jobs/handlers.py): usage writes.
- Calculate `(uncached_input × input_rate + cached_input × cached_rate + output × output_rate) / 1,000,000` for each model, then sum calls and embedding charges. Output already includes reasoning; do not add it twice.
- With the checked-in terra rates, 2,000 prompt tokens (500 cached) and 100 output tokens cost `$0.002025`. Reproduce this before inspecting the function. Then add a helper-model call using its own rate.
- Cover clamped cached counts, unknown-model price fallback, and missing usage metadata; recorded usage is limited by what the provider reports.
- **Evidence:** [pricing tests](../../backend/tests/llm/test_pricing.py), [collector tests](../../backend/tests/llm/test_usage.py).
- **Pass:** calculate a multi-call total and explain why answer length alone is insufficient.
- **Reference to create:** cost formula and worked examples. Primary reading: local pricing/collector code; values are repository examples, not current vendor quotes.

## 7. Explain budget decisions

**Win:** explain why work is admitted or refused.

- Read [settings](../../backend/app/core/config.py), [budget policy](../../backend/app/core/budgets.py), [usage service](../../backend/app/services/usage.py), [documents service](../../backend/app/services/documents.py), [research service](../../backend/app/services/research.py), [UsageMeter.tsx](../../frontend/src/features/chat/UsageMeter.tsx).
- Trace recorded daily spend, user/global admission checks, exact equality, UTC reset, and background-job charges. Defaults in the repo are `$0.50` per user and `$5.00` global per UTC day; deployed settings can override them.
- Compare ordinary admission with document/research preflight formulas and the document-count limit. With current default model rates the formula outputs are `$0.037` and `$0.043`; inspect what each estimate includes rather than assuming it captures every possible auxiliary call or retry.
- Neither check reserves money. Already-started work and concurrent admissions can take recorded spend above a daily cap. Budget resets at 00:00 UTC (05:30 India time).
- **Evidence:** [budget tests](../../backend/tests/core/test_budgets.py), [usage service tests](../../backend/tests/services/test_usage.py), document/research service tests discovered for that lesson.
- **Pass:** predict below/equal/above-limit cases and distinguish HTTP admission refusal from a pipeline refusal rendered as a chat reply. Separate rate limits from USD limits.
- **Reference to create:** limits and admission checklist. Primary reading: local budget/service code.

## 8. Debug an entire workflow

**Win:** choose the next useful piece of evidence when a request fails.

- Trace a research-to-PDF request through route selection, plan approval, searches, streamed report, PDF job, polling, and usage accounting. Use synthetic events and fake models for a reproducible exercise.
- Diagnose five supplied cases: unexpected fallback, interrupted stream, rejected resume, pending PDF, and budget refusal. For each, identify the responsible boundary, next source/state/event to inspect, and one competing explanation to rule out.
- **Pass:** draw the complete sequence without the walkthrough, identify both SSE connections, distinguish worker work from graph work, and calculate a supplied usage total. Review the explanation with the teaching agent before recording mastery.

## Validation and boundaries

- Use existing tests as evidence; predict before reading assertions. No paid calls are required.
- Run only the relevant checks for an exercise. Unit work uses `LLM_MODE=fake`; database tests require isolated local test infrastructure. Read folder instructions before running them.
- Refresh source pointers before future lessons. Do not silently rewrite a lesson to match a newer framework API than the repo uses.
- No application interface, model behavior, or architectural changes are part of this course setup.
