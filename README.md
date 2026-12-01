# Credential Recognition Policy Brief

A five-slide interactive presentation with a sixth source page, based on `credential_recognition_brief.md`:

1. The problem
2. Recommendations
3. Implementation
4. Tradeoffs
5. Expected outcomes
6. Sources

Interactive elements let viewers explore the access pathway, select implementation
workstreams, reveal responses to key tradeoffs, and move directly to the source page.

The Problem slide links to a standalone interactive barriers diagram. Regenerate it
after editing the generator:

```bash
python3 scripts/create_barriers_diagram.py
```

## Preview locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Use the arrow keys, Page Up/Page Down, or the on-screen controls to move through the presentation.

## Publish

The site is buildless and GitHub Pages-ready. Serve the repository root from the `main` branch.
