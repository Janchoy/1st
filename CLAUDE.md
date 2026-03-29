# CLAUDE.md

This file provides guidance for AI assistants working with this codebase.

## Project Overview

**1st** is a basic greetings chatbot built on the [Init.ai](https://init.ai) conversational AI platform. It demonstrates a simple greeting/goodbye flow and serves as a tutorial project based on the [Greetings tutorial](http://docs.init.ai/docs/tutorial-1-greetings).

## Repository Structure

```
1st/
├── CLAUDE.md                          # This file
├── README.md                          # Project overview and setup instructions
├── package.json                       # Node.js dependencies and scripts
├── init.yaml                          # Init.ai project configuration
├── .nvmrc                             # Pins Node.js version to 4.3.2
├── .gitignore                         # Standard Node.js gitignore
├── behavior/
│   └── scripts/
│       ├── index.js                   # Main bot logic (entry point)
│       └── lib/
│           └── .gitkeep              # Reserved for shared utilities
└── language/
    └── conversations/
        ├── .gitkeep
        └── greeting_01.md            # NLU training conversation
```

## Tech Stack

- **Runtime**: Node.js 4.3.2 (pinned via `.nvmrc`)
- **Framework**: Init.ai conversational platform
- **Key packages**:
  - `initai-node` (~0.0.7): Init.ai Node.js runtime client
  - `initai-dev-server` (^0.4.8): Local development server

## Architecture

### Entry Point — `behavior/scripts/index.js`

Exports a single `handle(client)` function using Init.ai's flow-based architecture:

**Steps** (defined via `client.createStep`):
- `sayHello` — Fires on first message; sends welcome, documentation link, and instructions. Sets `helloSent: true` in conversation state to prevent repetition.
- `handleGreeting` — Responds to messages classified as `greeting`.
- `handleGoodbye` — Responds to messages classified as `goodbye`.
- `untrained` — Fallback; responds with an apology when no classification matches.

**Flow** (defined via `client.runFlow`):
```js
client.runFlow({
  classifications: {
    goodbye: 'goodbye',   // maps NLU class → stream name
    greeting: 'greeting',
  },
  streams: {
    goodbye: handleGoodbye,
    greeting: handleGreeting,
    main: 'onboarding',       // default entry stream
    onboarding: [sayHello],
    end: [untrained],         // fallback stream
  }
})
```

### NLU Training — `language/conversations/`

Conversation files (`.md`) train the Init.ai NLU classifier. Format:

```
User message
* classification_label

< Bot response
* classification_label
```

Lines prefixed with `<` are bot turns. Lines prefixed with `*` are classification labels. Add new `.md` files here to extend the bot's understanding.

## Development Workflow

### Setup

```bash
nvm use          # Switch to Node.js 4.3.2
npm install      # Install dependencies
```

### Run Locally

```bash
npm start        # Starts initai-dev-server
```

### Adding New Intents

1. Add a new training conversation in `language/conversations/<name>.md` with the appropriate classification labels.
2. Add a new step in `behavior/scripts/index.js` using `client.createStep`.
3. Register the classification and stream in the `client.runFlow` call.

### Adding Bot Responses

Responses are referenced by string keys passed to `client.addResponse('key')`. These keys map to response templates defined in the Init.ai platform console. Dynamic data can be passed as the second argument:

```js
client.addResponse('provide/documentation', {
  documentation_link: 'http://docs.init.ai',
})
```

## Key Conventions

- **Strict mode**: All JS files use `'use strict'` at the top.
- **No build step**: Plain JavaScript, no transpilation or bundling.
- **No tests**: No test framework is configured.
- **Conversation state**: Use `client.getConversationState()` and `client.updateConversationState({})` for persisting state across turns.
- **Step contract**: Every step must define `satisfied()` (returns boolean) and `prompt()` (sends response and calls `client.done()`).
- **Streams vs classifications**: `classifications` maps NLU labels to stream names; `streams` maps stream names to steps or arrays of steps.

## Init.ai Configuration — `init.yaml`

```yaml
init_version: 0.0.20
app_name: 1st
split_messages: none
```

- `split_messages: none` means multi-part bot responses are sent as a single message.

## Important Notes

- Node.js 4.3.2 is very old (2016 era). Do not upgrade dependencies without testing — the Init.ai SDK may not support newer Node.js versions.
- There is no CI/CD, linting, or formatting tooling configured.
- The `behavior/scripts/lib/` directory is empty but reserved for shared helper modules.
- This is a private, unlicensed tutorial project — not intended for production use.
