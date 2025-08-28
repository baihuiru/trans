// Jest setup file
// Mock lit imports are handled by moduleNameMapper

// Mock console.warn for tests
const originalWarn = console.warn;
beforeEach(() => {
  console.warn = jest.fn();
});

afterEach(() => {
  console.warn = originalWarn;
});

// Mock customElements if not available
if (typeof customElements === 'undefined') {
  global.customElements = {
    define: jest.fn(),
    get: jest.fn(),
    whenDefined: jest.fn().mockResolvedValue(undefined),
    upgrade: jest.fn()
  };
}

// Global test utilities
declare global {
  namespace jest {
    interface Matchers<R> {
      toBeCustomElement(): R;
    }
  }
}

// Custom Jest matcher
expect.extend({
  toBeCustomElement(received: any) {
    const pass = typeof received === 'function' && 
                 (received.prototype instanceof HTMLElement || received.name);
    
    if (pass) {
      return {
        message: () => `expected ${received} not to be a custom element class`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a custom element class`,
        pass: false,
      };
    }
  },
});

export {};
