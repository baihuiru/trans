// Mock for @lit-labs/react
const createComponent = (root, component, props) => {
  // Mock implementation
  if (root && component) {
    const element = document.createElement('div');
    element.textContent = 'Mocked React Component';
    if (root.appendChild) {
      root.appendChild(element);
    }
  }
  return null;
};

module.exports = {
  createComponent
};
