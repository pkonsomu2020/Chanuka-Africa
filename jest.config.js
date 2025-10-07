export default {
  // Browser‑like test env
  testEnvironment: 'jsdom',

  // Look in tests/ (and keep tests co‑located, if any, under src/)
  roots: ['<rootDir>/tests', '<rootDir>/src'],

  // Map file types & aliases
  moduleNameMapper: {
    // CSS / images → stub
    '\\.(css|less|scss|sass|jpg|jpeg|png|gif|svg)$': 'identity-obj-proxy',
    // @/… → src/…
    '^@/(.*)$': '<rootDir>/src/$1',
  },

  // Global setup (RTL matchers, etc.)
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.js'],

  // Transform modern JS/TS & JSX
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
};
