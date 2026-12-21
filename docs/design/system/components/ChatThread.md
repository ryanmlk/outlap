# ChatThread

The analyst conversation: user questions, streamed analyst answers, their steps, data and checks.

## Anatomy

- User message: right-aligned bubble, `surface-3`, `body`.
- Analyst message: full-width prose (`body-lg`, max `measure`), header row with “AI-generated” label (`.ol-ai-label`) and the NumbersCheck mark once finished.
- Order inside an answer: ToolSteps (while working, collapses to “6 steps” after) → streamed text → InlineChartCard(s) → DataUsedPanel.
- Streaming caret: 8px `accent` block after the last character.

## Variants

- Live thread, read-only (shared or example conversation: no ChatInput, “Example” label).

## States

- Thinking (steps only), streaming (caret, Stop button in ChatInput), done, stopped (“Stopped by you” note), failed (Alert with Retry; partial text kept and marked “Incomplete”).

## Sizes and spacing

- Messages `space-6` apart; user bubble padding `space-2`/`space-3`, `radius-lg`; analyst prose max `measure`.

## Responsive

- Full width on phone; user bubbles max 85%.

## Accessibility

- Thread is a `role="log"` with `aria-live="polite"`; streamed text is announced in sentence chunks, not per token.
- Reduced motion: no caret blink; text arrives in sentence chunks.
- Every analyst message is labelled “AI-generated” in text.
- Keyboard and focus order: Each message is an `<article>` with a heading for its author; Tab moves through links and controls inside answers in order (steps toggle → text links → chart → Data used).
