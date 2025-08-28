// Mock for lit library
class LitElement extends HTMLElement {
  constructor() {
    super();
    this.shadowRoot = this.attachShadow({ mode: 'open' });
  }
  
  static styles = '';
  
  render() {
    return '';
  }
  
  firstUpdated() {}
  updated() {}
  requestUpdate() {}
  disconnectedCallback() {}
}

const html = (strings, ...values) => {
  return strings.join('');
};

const css = (strings, ...values) => {
  return strings.join('');
};

const unsafeCSS = (value) => value;

const property = () => (target, propertyKey) => {};
const state = () => (target, propertyKey) => {};

module.exports = {
  LitElement,
  html,
  css,
  unsafeCSS,
  property,
  state
};
