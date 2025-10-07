# Chanuka Frontend

[![CI](https://github.com/Chanuka-Africa/chanuka-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Chanuka-Africa/chanuka-frontend/actions/workflows/ci.yml)
[![CD](https://vercelbadge.vercel.app/api/Chanuka-Africa/chanuka-frontend)](https://vercel.com/Chanuka-Africa/chanuka-frontend)
[![Renovate](https://github.com/Chanuka-Africa/chanuka-frontend/actions/workflows/renovate.yml/badge.svg)](https://github.com/Chanuka-Africa/chanuka-frontend/actions/workflows/renovate.yml)
[![React Version](https://img.shields.io/badge/react-19.1.0-blue.svg)](https://reactjs.org/)
[![Vite Version](https://img.shields.io/badge/vite-7.0.3-646cff.svg)](https://vitejs.dev/)
[![Node Version](https://img.shields.io/badge/node-18+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)
- [Help Commands](#help-commands)

## Overview

Chanuka Frontend is a modern React application built with Vite, featuring fast development and optimized builds. This project uses React 19, Tailwind CSS v4, and modern development tools for a seamless developer experience.

## Prerequisites

- Node.js 18+ (recommended: 20+)
- npm 9+ or yarn 1.22+
- Git

## Installation

1. Clone the repository
```bash
# HTTPS cloning
$ git clone https://github.com/Chanuka-Africa/chanuka-frontend.git

# SSH cloning (use a password-protected SSH key)
$ git clone git@github.com:Chanuka-Africa/chanuka-frontend.git
```

2. Navigate to the project directory
```bash
$ cd chanuka-frontend
```

3. Install dependencies
```bash
$ npm install
```

4. Start the development server
```bash
$ npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

### Development
- Start the development server with hot module replacement (HMR)
```bash
$ npm run dev
```

### Production Build
- Build the project for production
```bash
$ npm run build
```

### Preview Production Build
- Preview the production build locally
```bash
$ npm run preview
```

### Linting
- Run ESLint to check for code quality issues
```bash
$ npm run lint
```

## Testing

Tests are located in the `src/` folder alongside components.

To run tests:
```bash
# Run all tests
$ npm test

# Run tests in watch mode
$ npm run test:watch

# Run tests with coverage
$ npm run test:coverage
```

## Project Structure

```
chanuka-frontend/
├── public/             # Static assets
├── src/                # Source code
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # Reusable React components
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── services/       # API services 
│   ├── store/          # State management 
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main App component
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles with Tailwind
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## Tech Stack

- **React 19** - UI library with latest features
- **Vite 7** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## Contact

To contact us or report issues, please create an issue [here](https://github.com/DavidWatibini/chanuka-frontend/issues/new/choose)

## License

MIT License - See [LICENSE](LICENSE) for details

## Help Commands

### NPM Scripts
```bash
Available commands:
  npm run dev          Start development server with HMR
  npm run build        Build for production
  npm run preview      Preview production build locally
  npm run lint         Run ESLint for code quality checks
  npm install          Install all dependencies
  npm run test         Run test suite
  npm run test:watch   Run tests in watch mode
  npm run test:coverage Generate test coverage report
```

### Vite Commands
```bash
# Development server
$ npx vite

# Build for production
$ npx vite build

# Preview production build
$ npx vite preview

# Vite help
$ npx vite --help
```

### Tailwind Commands
```bash
# Watch for changes (if using separate CSS build)
$ npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch

# Build CSS for production
$ npx tailwindcss -i ./src/index.css -o ./dist/output.css --minify
```

---
