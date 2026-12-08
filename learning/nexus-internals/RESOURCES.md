# Nexus internals resources

Reviewed for this course on 2026-12-08. Read only the assigned section before each exercise. Source code establishes what Nexus does; official documentation explains the underlying mechanism.

## Knowledge

- [Nexus SSE decision, ADR-0006](../../adr/0006-sse-streaming-protocol.md): transport, run lifetime, disconnection, and recovery choices. Primary reading for session 1; verify details against current code.
- [Nexus job queue decision, ADR-0007](../../adr/0007-postgres-job-queue.md): why this app uses Postgres instead of Celery and how jobs survive process boundaries. Use for sessions 1 and 5.
- [Nexus intent router decision, ADR-0010](../../adr/0010-intent-router.md): routing intent and constraints. Use alongside the current router and graph builder in session 4.
- [Nexus OpenAPI contract](../../docs/02_outputs/04_api_spec.yaml): authoritative event/request schemas. Use when tracing an event across Python and generated TypeScript.
- [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events): read “Event stream format” for frame boundaries and fields in session 2. Its EventSource examples illustrate the protocol; Nexus reads a POST response with `fetch` instead.
- [LangGraph: Streaming](https://docs.langchain.com/oss/python/langgraph/streaming): read the stream-mode descriptions for messages and custom data. Nexus uses `astream` without the newer versioned output shape shown in some examples; follow the tuple handling in `RunService._drive`.
- [LangGraph: Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts): read “Pause using interrupt,” “Resuming interrupts,” and the rules about replay and side effects. Use for session 3; Nexus adds its own approval validation and expiry.
- [PostgreSQL 18: SELECT](https://www.postgresql.org/docs/18/sql-select.html): read “The Locking Clause,” especially `SKIP LOCKED`. Use for session 5's competing-worker exercise.
- [Repository price table and formula](../../backend/app/llm/pricing.py): exact local price lookup and cached/uncached calculation. Use for session 6; these are configured repository values, not a current pricing quotation.
- [Repository usage collector](../../backend/app/llm/usage.py): aggregation across calls/models and embedding charges. Use with existing usage tests in session 6.
- [Repository budget policy](../../backend/app/core/budgets.py): equality boundary, reset calculation, and error construction. Use with the service-level checks in session 7.

## Wisdom (Communities)

- [LangChain Forum](https://forum.langchain.com/): official community linked by the LangGraph documentation. Optional place to discuss a minimal interrupt/streaming reproduction after understanding the local flow. Do not post user data or secrets.

No community enrollment is required or planned. The learner's preference has not been established.

## Gaps and freshness

- The course does not verify current commercial model prices. Refresh provider documentation before changing production rates; the learning exercises use the checked-in table.
- Framework docs evolve. Consult `backend/uv.lock` and the installed library before applying a newer API example to this app.
- Live-provider routing quality is outside this course. Fake routing exercises validate application branches, not classifier quality.

## Source map

See [PLAN.md](PLAN.md) for the source symbols and existing tests assigned to each session.
