import React from 'react';
import ReactDOM from 'react-dom';
import { createComponent } from '@lit-labs/react';
import { BaseTransformer } from '../core/base-transformer';
import { ComponentConfig, TransformerPlugin } from '../types';

export class ReactTransformer extends BaseTransformer implements TransformerPlugin {
  name = 'react-transformer';
  framework = 'react' as const;

  constructor() {
    super('react');
  }

  transform(component: any, config: ComponentConfig): typeof HTMLElement {
    this.validateConfig(config);

    return this.createWebComponent(component, config, (element: any) => {
      this.renderReactComponent(element, component, config);
    });
  }

  private renderReactComponent(element: any, component: any, config: ComponentConfig) {
    if (!element.componentRoot) return;

    try {
      element.componentInstance = createComponent(element.componentRoot, component, {
        ...element.getProps(),
        ...element.getEventHandlers(),
      });
    } catch (error) {
      console.error('Failed to render React component:', error);
      element.componentRoot.innerHTML = `<div style="color: red;">Error: Failed to render React component</div>`;
    }
  }

  // 便捷方法
  transformAndRegister(component: any, config: ComponentConfig): typeof HTMLElement {
    const WebComponent = this.transform(component, config);

    if (!customElements.get(config.tagName)) {
      customElements.define(config.tagName, WebComponent);
    }

    return WebComponent;
  }

  // 批量转换
  transformMultiple(components: Array<{ component: any; config: ComponentConfig }>): Array<{
    tagName: string;
    WebComponent: typeof HTMLElement;
  }> {
    return components.map(({ component, config }) => ({
      tagName: config.tagName,
      WebComponent: this.transform(component, config),
    }));
  }
}

// 创建默认实例
export const reactTransformer = new ReactTransformer();

// 便捷函数
export function transformReactComponent(
  component: any,
  config: ComponentConfig
): typeof HTMLElement {
  return reactTransformer.transform(component, config);
}

export function transformAndRegisterReactComponent(
  component: any,
  config: ComponentConfig
): typeof HTMLElement {
  return reactTransformer.transformAndRegister(component, config);
}
