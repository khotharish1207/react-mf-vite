# React Micro Frontends with Vite, React & TypeScript

A hands-on Micro Frontend architecture built with **React, TypeScript, Vite, and Module Federation**.

This repository demonstrates how to design, develop, integrate, test, and deploy independently structured frontend applications using a Micro Frontend architecture.

The project is developed as a step-by-step learning series, covering everything from the initial application setup to production-oriented deployment practices.

## Overview

Micro Frontends extend the principles of Microservices to frontend development by splitting a large frontend application into smaller, independently developed and maintained applications.

In this project, we build a simple e-commerce-style application consisting of one Host application and three Remote applications.

### Architecture

```mermaid
flowchart TB
    Shell["Shell App (Host)<br/>React + Vite"]
    Products["Products Remote"]
    Cart["Cart Remote"]
    Profile["Profile Remote"]

    Shell --> Products
    Shell --> Cart
    Shell --> Profile

    Products --> Store["Shared Cart Store<br/>Authentication Store"]
    Cart --> Store
    Profile --> Store
```

### Applications

| Application | Port | Responsibility |
|---|---:|---|
| Shell App | 5000 | Host application, routing, authentication and integration |
| Products Remote | 5001 | Product listing and cart interactions |
| Cart Remote | 5002 | Cart management and shared cart state |
| Profile Remote | 5003 | User profile and authentication information |

**Shell App** acts as the application entry point and integrates the Remote applications at runtime using Module Federation.

Each Remote is developed as a separate Vite application and exposes functionality that can be consumed by the Shell.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| Module Federation | Runtime integration of independent applications |
| `@module-federation/vite` | Vite Module Federation integration |
| React Router | Application routing |
| Zustand | Shared state management |
| CSS Modules | Component-level styling |
| Vitest | Unit and component testing |
| React Testing Library | Component testing |
| Playwright | End-to-end testing |
| GitHub Actions | CI/CD automation |
| GitHub Pages | Static hosting demonstration |

## Repository Structure

```text
react-mf-vite/
│
├── shell-app/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── remotes.d.ts
│   │   ├── router.tsx
│   │   └── store/
│   ├── module-federation.config.ts
│   ├── vite.config.ts
│   └── package.json
│
├── products-app/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── remotes.d.ts
│   ├── module-federation.config.ts
│   ├── vite.config.ts
│   └── package.json
│
├── cart-app/
│   ├── src/
│   │   ├── components/
│   │   └── remotes.d.ts
│   ├── module-federation.config.ts
│   ├── vite.config.ts
│   └── package.json
│
├── profile-app/
│   ├── src/
│   │   ├── components/
│   │   └── remotes.d.ts
│   ├── module-federation.config.ts
│   ├── vite.config.ts
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── package.json
├── package-lock.json
└── README.md
```

*The structure above represents the intended project organization; individual folders and files are introduced progressively throughout the chapters.*

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 22 or later
- npm
- Git
- A code editor such as Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/khotharish1207/react-mf-vite.git

cd react-mf-vite
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Install application dependencies

Each application maintains its own dependencies.

```bash
cd shell-app
npm install

cd ../products-app
npm install

cd ../cart-app
npm install

cd ../profile-app
npm install

cd ..
```

If the repository contains the corresponding lockfiles, you can use `npm ci` instead for reproducible installations.

### 4. Start all applications

From the repository root:

```bash
npm run dev
```

The root development script uses `concurrently` to start all four applications.

Once the applications are running, access them using:

| Application | URL |
|---|---|
| Shell App | http://localhost:5000 |
| Products Remote | http://localhost:5001 |
| Cart Remote | http://localhost:5002 |
| Profile Remote | http://localhost:5003 |

Open the Shell application to explore the integrated Micro Frontend experience.

## Module Federation Configuration

This project uses `@module-federation/vite` to integrate the Host and Remote applications.

Each application maintains its own `module-federation.config.ts`.

### Shell App

The Shell consumes the three Remote applications and exposes shared modules.

Example exposed modules:

```ts
exposes: {
  "./store": "./src/store/cartStore.ts",
  "./auth": "./src/store/authStore.ts",
}
```

### Remote Applications

Each Remote exposes its own functionality.

| Remote | Exposed module |
|---|---|
| Products | `./ProductList` |
| Cart | `./CartSummary` |
| Profile | `./ProfileCard` |

Remote applications consume the Shell's exposed modules when shared functionality is required.

### Shared Dependencies

React and React DOM are configured as shared singleton dependencies.

```ts
shared: {
  react: {
    singleton: true,
    requiredVersion: packageJson.dependencies.react,
  },
  "react-dom": {
    singleton: true,
    requiredVersion: packageJson.dependencies["react-dom"],
  },
}
```

This helps avoid loading incompatible duplicate React instances across the integrated applications.

## Key Features

### 1. Independent Micro Frontends

- Separate Vite applications.
- Independent development servers.
- Runtime integration using Module Federation.
- Explicit exposed module contracts.

### 2. Routing

- Centralized routing through the Shell.
- React Router integration.
- Navigation between Remote applications.
- Hash-based routing for GitHub Pages deployment.

### 3. Communication Between Remotes

Explore different approaches to communication:

- Custom Events.
- Shared state management.
- Host-owned shared stores.
- Runtime contracts between applications.

### 4. Shared State Management

Zustand is used to demonstrate shared cart state.

- Shell-owned cart store.
- Products Remote updates cart state.
- Cart Remote subscribes to cart changes.
- Cart state persists using session storage.

### 5. Authentication & Authorization

Authentication is managed centrally through the Shell.

- Shared authentication store.
- Login and logout.
- Protected routes.
- Role-based access control.
- User and admin access scenarios.

### 6. Error Handling & Resilience

- React Error Boundaries.
- Remote-specific error handling.
- Suspense loading fallbacks.
- Asynchronous error handling.
- Isolated failure handling.

### 7. Testing

Different testing layers are demonstrated:

- Vitest for unit testing.
- React Testing Library for component testing.
- Playwright for end-to-end testing.
- Integration testing across Micro Frontends.

### 8. Build, Deployment & CI/CD

- Production builds using Vite.
- Environment-specific Remote URLs.
- GitHub Actions automation.
- GitHub Pages deployment.
- Production deployment considerations.

## Authentication Demo

The authentication implementation uses mock credentials for demonstration.

| Role | Email | Password |
|---|---|---|
| User | `user@demo.com` | `Password123!` |
| Admin | `admin@demo.com` | `Password123!` |

**Important:** These credentials are for local learning and demonstration only.

The authentication implementation is not a production security solution. Real applications should use a suitable identity provider, secure session management, and backend authorization.

Frontend route guards improve the user experience but must never replace server-side authorization.

## Testing

The project demonstrates testing at multiple levels.

### Unit and Component Tests

Vitest and React Testing Library are used to test:

- Custom hooks.
- Zustand stores.
- React components.
- Error handling.
- Loading and success states.

Run the test scripts from the relevant application directory, using the scripts defined in its `package.json`.

### End-to-End Tests

Playwright is used to validate integrated application behavior, including:

- Login flow.
- Navigation between Remote applications.
- Shared state behavior.
- Authentication and authorization.
- Remote integration.

## Production Build

Each application can be built independently.

```bash
cd shell-app
npm run build

cd ../products-app
npm run build

cd ../cart-app
npm run build

cd ../profile-app
npm run build
```

Each application generates a `dist` directory containing its production build.

## Deployment

The project demonstrates deployment using GitHub Actions and GitHub Pages.

The deployment architecture uses separate application paths:

```text
YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/
│
├── shell/
├── products/
├── cart/
└── profile/
```

Production Remote entry URLs are configured through environment variables instead of hardcoding localhost URLs.

For deployment instructions, Vite base path configuration, GitHub Actions workflow, and troubleshooting, refer to Chapter 15.

**Note:** GitHub Pages is used as a static hosting demonstration. The example workflow builds and deploys all four applications together. Independent Remote deployments would require separate deployment pipelines and suitable hosting.

## Learning Roadmap

This repository is accompanied by a step-by-step article series covering the following topics.

| Chapter | Topic |
|---|---|
| 01 | Introduction to Micro Frontends |
| 02 | Understanding Module Federation |
| 03 | Project Architecture and Technology Stack |
| 04 | Setting Up Multiple Vite Applications |
| 05 | Configuring Module Federation |
| 06 | Integrating Remote Applications |
| 07 | Completing the Host and Remote Setup |
| 08 | Communication Between Micro Frontends |
| 09 | Routing in Micro Frontends |
| 10 | Managing Shared Dependencies |
| 11 | Shared State Management |
| 12 | Authentication & Authorization |
| 13 | Error Handling & Resilience |
| 14 | Testing Micro Frontends |
| 15 | Build, Deployment & CI/CD |


Each chapter builds on the previous implementation, gradually evolving the project into a more complete Micro Frontend architecture.

## Who Is This Project For?

This project is useful for:

- React developers learning Micro Frontends.
- Frontend developers exploring Module Federation.
- Developers interested in Vite-based architectures.
- Senior developers evaluating frontend scalability.
- Engineers learning shared state, routing, authentication, testing, and deployment patterns.

## Design Principles

The project explores several important architectural principles:

- Independent application development.
- Clear boundaries between Host and Remote applications.
- Explicit contracts between Micro Frontends.
- Controlled sharing of dependencies.
- Resilient Remote integration.
- Testable application boundaries.
- Environment-aware configuration.
- Production-oriented deployment practices.

Micro Frontends introduce architectural complexity, so they should be adopted when independent ownership, deployment, or scaling needs justify that complexity.

## Contributing

Suggestions, improvements, and discussions are welcome!

If you find an issue or have an idea:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

For architectural discussions, feel free to open an issue.

## Connect & Follow the Series

If you're exploring Micro Frontends with React, TypeScript, and Vite, follow the chapter-by-chapter implementation and discussions.

**Repository:**  
https://github.com/khotharish1207/react-mf-vite

**Author:** Harish Khot

---

⭐ If you find this project useful, consider giving the repository a star!

Happy coding! 🚀