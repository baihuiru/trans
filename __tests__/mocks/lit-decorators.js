// Mock for lit/decorators.js
const property = () => (target, propertyKey) => {};
const state = () => (target, propertyKey) => {};
const customElement = (tagName) => (target) => target;

module.exports = {
  property,
  state,
  customElement
};
