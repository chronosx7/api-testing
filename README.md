# API Testing Template

A reusable API testing project template built with:

- Vitest
- TypeScript
- Node.js

Designed for:
- API regression testing
- Environment-based testing (DEV / QA / etc.)
- JWT authentication flows
- JSON payload testing
- Reusable fixtures and utilities

---

# Features

- Environment variable support
- Secure credential management via `.env` files
- JSON fixture loading
- Deep-clone utilities for payload mutation
- Structured project organization
- Easily portable between projects

---

# Project Structure

```txt
project/
├── src/
│   ├── config/
│   ├── fixtures/
│   ├── utils/
│   └── auth/
├── tests/
├── .env.example
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

---

# Installation

```bash
npm install
```

---

# Environment Variables

Create environment files such as:

```txt
.env.dev
.env.qa
```

Example:

```env
API_BASE_URL=
CLIENT_ID=
CLIENT_SECRET=
TENANT_ID=
SUBSCRIPTION_KEY=
```

Never commit real credentials to source control.

---

# Git Ignore

Recommended `.gitignore` entries:

```gitignore
.env*
!.env.example
node_modules
coverage
dist
```

---

# Running Tests

```bash
npm run test
```

---

# Fixtures

JSON payloads should be stored under:

```txt
src/fixtures/
```

Canonical payloads should remain minimal and valid whenever possible.

Test-specific mutations should generally be performed in code rather than by creating many duplicated JSON files.

Example:

```ts
const payload = clone(validUser)
payload.email = ""
```

---

# Authentication

Authentication logic should be centralized and reusable.

Recommended approach:
- isolate token generation
- cache tokens when possible
- avoid generating tokens inside every test

---

# Goals

This template aims to provide:
- maintainable API testing
- reusable testing infrastructure
- portable project setup
- cleaner alternatives to GUI-based API collections

---

# Future Improvements

Potential additions:
- schema validation
- API clients
- response contract testing
- reporting
- CI/CD integration
- test data factories
- randomized payload generation
- property-based testing
