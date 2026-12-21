# ApiDocs

Readable layout for the API docs page: endpoint list with method, path, description, parameters and example response.

## Anatomy

- Two columns from `bp-lg`: a sticky endpoint index (240px) and the content (max `measure` for prose, wider for code).
- Endpoint block: method tag (`code`, outlined — methods are never colour-coded only), path (`code`, 14px), access rule pill (“Login”, “Admin”, “Public”), description, parameters table, example request/response in `.ol-code-block`.

## Variants

- Endpoint page (one endpoint per section) and Overview (auth, rate limits, errors). Access pill variants: Public, Login, Admin.

## States

- Copy button: default → “Copied” for 2 s; anchor link: hover shows the # icon; index item for the section in view is `aria-current="true"` with an `accent` bar.

## Sizes and spacing

- Index 240px with `space-2` item padding; content gap `space-8` between endpoints; parameter tables use the compact DataTable; code blocks `space-3` padding, `radius-md`.

## Responsive

- Index becomes a Select at the top under `bp-lg`; code blocks scroll horizontally inside themselves.

## Accessibility

- Each endpoint is a heading with an anchor link; code blocks are `<pre><code>` with a copy button.
- Keyboard and focus order: Focus order: skip link → index → content. Index items are links that move focus to the endpoint heading.
