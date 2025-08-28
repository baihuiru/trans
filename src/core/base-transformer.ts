import { LitElement, html, css, PropertyValues, CSSResult, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ComponentConfig, ComponentFramework } from '../types';

export abstract class BaseTransformer {
  protected framework: ComponentFramework;

  constructor(framework: ComponentFramework) {
    this.framework = framework;
  }

  abstract transform(component: any, config: ComponentConfig): typeof HTMLElement;

  protected createWebComponent(
    component: any,
    config: ComponentConfig,
    renderFn: (element: LitElement) => void
  ): typeof HTMLElement {
    const { tagName, props = {}, events = [], styles = '', shadow = true } = config;

    class WebComponent extends LitElement {
      static styles = styles ? unsafeCSS(styles) : css``;

      @state()
      private componentRoot: HTMLElement | null = null;

      private componentInstance: any = null;
      private eventListeners: Map<string, EventListener> = new Map();

      // 动态属性存储
      private _dynamicProps: Record<string, any> = {};

      constructor() {
        super();
        this.setupProps(props);
        this.setupEvents(events);
      }

      private setupProps(propsConfig: Record<string, any>) {
        Object.keys(propsConfig).forEach(propName => {
          const descriptor = {
            get(this: WebComponent) {
              return this._dynamicProps[propName] ?? propsConfig[propName];
            },
            set(this: WebComponent, value: any) {
              const oldValue = this._dynamicProps[propName];
              this._dynamicProps[propName] = value;
              this.requestUpdate(propName, oldValue);
            },
            enumerable: true,
            configurable: true,
          };

          Object.defineProperty(this, propName, descriptor);
          this._dynamicProps[propName] = propsConfig[propName];
        });
      }

      private setupEvents(eventNames: string[]) {
        eventNames.forEach(eventName => {
          const handler = (data: any) => {
            this.dispatchEvent(
              new CustomEvent(eventName, {
                detail: data,
                bubbles: true,
                composed: true,
              })
            );
          };
          this.eventListeners.set(eventName, handler);
        });
      }

      render() {
        return html`<div id="component-root"></div>`;
      }

      firstUpdated() {
        this.componentRoot = this.shadowRoot?.getElementById('component-root') || null;
        if (this.componentRoot) {
          renderFn(this);
        }
      }

      updated(changedProperties: PropertyValues) {
        if (changedProperties.size > 0 && this.componentInstance) {
          this.updateComponent();
        }
      }

      protected updateComponent() {
        // Override in specific implementations
      }

      protected getProps(): Record<string, any> {
        const result: Record<string, any> = {};
        Object.keys(props).forEach(propName => {
          if (this._dynamicProps[propName] !== undefined) {
            result[propName] = this._dynamicProps[propName];
          }
        });
        return result;
      }

      protected getEventHandlers(): Record<string, any> {
        const handlers: Record<string, any> = {};
        events.forEach(eventName => {
          const handler = this.eventListeners.get(eventName);
          if (handler) {
            handlers[`on${eventName.charAt(0).toUpperCase() + eventName.slice(1)}`] = handler;
          }
        });
        return handlers;
      }

      disconnectedCallback() {
        super.disconnectedCallback();
        this.cleanup();
      }

      protected cleanup() {
        // Override in specific implementations
      }
    }

    return WebComponent;
  }

  protected validateConfig(config: ComponentConfig): void {
    if (!config.tagName) {
      throw new Error('ComponentConfig must have a tagName');
    }

    if (!config.tagName.includes('-')) {
      throw new Error('Custom element tag name must contain a hyphen');
    }

    if (customElements.get(config.tagName)) {
      console.warn(`Custom element ${config.tagName} is already defined`);
    }
  }
}
