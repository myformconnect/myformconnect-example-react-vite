# Framework source (optional)

This repo is published as a static demo from the `gh-pages` branch, but teams often integrate MyFormConnect inside a real **React (Vite, Node 24 LTS)** project.

Key integration point:
- Use the MyFormConnect form action URL pattern from the official docs: https://myformconnect.io/docs/getting-started
- Set your `<form action="https://myformconnect.io/f/<FORM_UUID>" method="POST">`

Replace placeholders:
- `YOUR_CONTACT_FORM_UUID`
- `YOUR_LEAD_FORM_UUID`
