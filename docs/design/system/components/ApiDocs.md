# ApiDocs

Readable layout for the API docs page: endpoint list with method, path, description, parameters and example response.

## Anatomy

- Two columns from `bp-lg`: a sticky endpoint index (240px) and the content (max `measure` for prose, wider for code).
- Endpoint block: method tag (`code`, outlined — methods are never colour-coded only), path (`code`, 14px), access rule pill (“Login”, “Admin”, “Public”), description, parameters table, example request/response in `.ol-code-block`.

## Responsive

- Index becomes a Select at the top under `bp-lg`; code blocks scroll horizontally inside themselves.

## Accessibility

- Each endpoint is a heading with an anchor link; code blocks are `<pre><code>` with a copy button.
