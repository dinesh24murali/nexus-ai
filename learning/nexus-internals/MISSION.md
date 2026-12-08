# Mission: Trace and debug Nexus AI

## Why

Mohan wants to take ownership of a codebase built with AI assistance. Being able to explain a request's execution and locate a failure will make debugging possible without relying on another generated explanation at every step.

## Success looks like

- Trace an answer from the chat request through LangGraph and SSE into React.
- Explain how human approval pauses execution and a separate request resumes it.
- Predict intent routing, including commands and fallback decisions.
- Trace a background job from its database transaction through worker execution and UI updates.
- Calculate recorded model cost and explain admission/refusal under daily budgets.
- Diagnose each of these flows by naming the next source, event, or stored state to inspect.

## Constraints

- Comfortable web developer; focus on this repository rather than basic HTTP or syntax.
- Sessions last 20–30 minutes; short lessons, prediction exercises, and code tracing.
- Workspace: `learning/nexus-internals/`; local materials work without a server or paid API.
- Default application exercises to fake models and synthetic data.
- Use source and tests for repository behavior; label repository prices as repository values.

## Out of scope

- Rewriting the app, implementing Celery, or changing application APIs.
- Full-stack fundamentals, comprehensive LangGraph training, and live model benchmarking.
- Automated study schedules or required community participation.
