# MAGI Decision Terminal

A React + Vite demo that turns a single user question into a MAGI-style deliberation flow.

Each request is evaluated by three personas:

- `MELCHIOR`: logic and feasibility
- `BALTHASAR`: ethics and protection
- `CASPER`: instinct and uncertainty

The three persona responses are then sent into a final synthesis step, producing one combined answer.

## Features

- OpenAI-compatible chat completion API support
- Local model configuration for `API URL`, `API Key`, and `Model`
- Three local persona prompts stored in markdown files
- Persona voting states: `APPROVE`, `DENY`, `HOLD`
- Final MAGI synthesis response
- Desktop MAGI terminal layout
- Separate mobile UI with navigation, trinity board, history, and model-link setup
- Recent conversation context is included in model calls
- Local browser storage for API configuration and resolved history

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint:

```bash
npm run lint
```

## Model Configuration

The app expects an OpenAI-compatible chat completion endpoint.

Example configuration:

- `API URL`: `https://api.deepseek.com`
- `Model`: `deepseek-chat`

The API URL can be either:

- a provider root ending in `/v1`
- a full `/chat/completions` endpoint

The app stores the model configuration in `localStorage`.

## Project Structure

```text
src/
|- components/
|  |- magi/
|  |  |- desktop/
|  |  |- mobile/
|  |  |- magiTextConfig.ts
|  |  |- types.ts
|- hooks/
|  |- useMagiConfig.ts
|- personas/
|  |- balthasar.md
|  |- casper.md
|  |- melchior.md
|  |- synthesis.md
|- services/
|  |- magiResolver.ts
|  |- openaiCompatibleClient.ts
|- MagiChatInterface.tsx
```

## Notes

This is a frontend-only demo. API keys are stored and used directly in the browser, so this setup is suitable for local experiments and prototypes, not public production deployment.

Local planning notes and reference images are intentionally ignored by git:

- `plan/`
- `my-static/`

## License

Apache License 2.0. See [LICENSE](LICENSE).
