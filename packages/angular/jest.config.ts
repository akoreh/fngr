import type { Config } from 'jest';

const config: Config = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleNameMapper: {
    '^fngr/tap$': '<rootDir>/../../dist/recognizers/tap.mjs',
    '^fngr/doubletap$': '<rootDir>/../../dist/recognizers/doubletap.mjs',
    '^fngr/longpress$': '<rootDir>/../../dist/recognizers/longpress.mjs',
    '^fngr/swipe$': '<rootDir>/../../dist/recognizers/swipe.mjs',
    '^fngr/pan$': '<rootDir>/../../dist/recognizers/pan.mjs',
    '^fngr/pinch$': '<rootDir>/../../dist/recognizers/pinch.mjs',
    '^fngr/rotate$': '<rootDir>/../../dist/recognizers/rotate.mjs',
    '^fngr$': '<rootDir>/../../dist/index.mjs',
  },
};

export default config;
