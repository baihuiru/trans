import { createApp, h, App } from 'vue';
import { BaseTransformer } from '../core/base-transformer';
import { ComponentConfig, TransformerPlugin } from '../types';

export class VueTransformer extends BaseTransformer implements TransformerPlugin {
  name = 'vue-transformer';
  framework = 'vue' as const;

  constructor() {
    super('vue');
  }

  transform(component: any, config: ComponentConfig): typeof HTMLElement {
    this.validateConfig(config);

    return this.createWebComponent(component, config, (element: any) => {
      this.renderVueComponent(element, component, config);
    });
  }

  private renderVueComponent(element: any, component: any, config: ComponentConfig) {
    if (!element.componentRoot) return;

    try {
      const props = element.getProps();
      const eventHandlers = element.getEventHandlers();

      // 创建Vue应用实例
      const app: App = createApp({
        render() {
          return h(component, {
            ...props,
            ...eventHandlers,
          });
        },
      });

      // 挂载到DOM
      element.componentInstance = app.mount(element.componentRoot);

      // 保存app实例用于卸载
      element.vueApp = app;

      // 重写updateComponent方法
      element.updateComponent = () => {
        this.updateVueComponent(element, component);
      };

      // 重写cleanup方法
      element.cleanup = () => {
        this.cleanupVueComponent(element);
      };
    } catch (error) {
      console.error('Failed to render Vue component:', error);
      element.componentRoot.innerHTML = `<div style="color: red;">Error: Failed to render Vue component</div>`;
    }
  }

  private updateVueComponent(element: any, component: any) {
    if (!element.vueApp || !element.componentRoot) return;

    try {
      // 卸载旧的实例
      element.vueApp.unmount();

      // 创建新的实例
      const props = element.getProps();
      const eventHandlers = element.getEventHandlers();

      const app: App = createApp({
        render() {
          return h(component, {
            ...props,
            ...eventHandlers,
          });
        },
      });

      element.componentInstance = app.mount(element.componentRoot);
      element.vueApp = app;
    } catch (error) {
      console.error('Failed to update Vue component:', error);
    }
  }

  private cleanupVueComponent(element: any) {
    if (element.vueApp) {
      try {
        element.vueApp.unmount();
      } catch (error) {
        console.error('Failed to cleanup Vue component:', error);
      }
      element.vueApp = null;
      element.componentInstance = null;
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
export const vueTransformer = new VueTransformer();

// 便捷函数
export function transformVueComponent(component: any, config: ComponentConfig): typeof HTMLElement {
  return vueTransformer.transform(component, config);
}

export function transformAndRegisterVueComponent(
  component: any,
  config: ComponentConfig
): typeof HTMLElement {
  return vueTransformer.transformAndRegister(component, config);
}
