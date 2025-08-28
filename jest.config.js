export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src', '<rootDir>/__tests__'],
  testMatch: [
    '**/__tests__/**/*.+(ts|tsx|js)',
    '**/*.(test|spec).+(ts|tsx|js)'
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/__tests__/mocks/', '/__tests__/setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!(lit|@lit|@lit-labs)/)'
  ],
  moduleNameMapper: {
    '^lit$': '<rootDir>/__tests__/mocks/lit.js',
    '^lit/decorators.js$': '<rootDir>/__tests__/mocks/lit-decorators.js',
    '^@lit-labs/react$': '<rootDir>/__tests__/mocks/lit-labs-react.js'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/examples/**/*'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html']
};
