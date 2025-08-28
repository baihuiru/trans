// 核心导出
export { BaseTransformer } from './core/base-transformer';
export { ComponentTransformerRegistry } from './core/registry';

// 转换器导出
export { 
  ReactTransformer, 
  reactTransformer, 
  transformReactComponent, 
  transformAndRegisterReactComponent 
} from './transformers/react-transformer';

export { 
  VueTransformer, 
  vueTransformer, 
  transformVueComponent, 
  transformAndRegisterVueComponent 
} from './transformers/vue-transformer';

// 类型导出
export type { 
  ComponentConfig, 
  TransformerOptions, 
  WebComponentInstance, 
  ComponentFramework, 
  TransformerPlugin, 
  TransformerRegistry 
} from './types';

// 主要API
import { ComponentTransformerRegistry } from './core/registry';
import { reactTransformer } from './transformers/react-transformer';
import { vueTransformer } from './transformers/vue-transformer';
import { ComponentConfig, ComponentFramework } from './types';

// 初始化默认转换器
const registry = ComponentTransformerRegistry.getInstance();
registry.register(reactTransformer);
registry.register(vueTransformer);

// 统一转换API
export function transformComponent(
  component: any, 
  config: ComponentConfig, 
  framework: ComponentFramework
): typeof HTMLElement {
  const transformer = registry.getTransformer(framework);
  
  if (!transformer) {
    throw new Error(`No transformer found for framework: ${framework}`);
  }
  
  return transformer.transform(component, config);
}

// 统一注册API
export function transformAndRegister(
  component: any, 
  config: ComponentConfig, 
  framework: ComponentFramework
): typeof HTMLElement {
  const WebComponent = transformComponent(component, config, framework);
  
  if (!customElements.get(config.tagName)) {
    customElements.define(config.tagName, WebComponent);
  }
  
  return WebComponent;
}

// 批量转换API
export function transformMultiple(
  components: Array<{ 
    component: any; 
    config: ComponentConfig; 
    framework: ComponentFramework 
  }>
): Array<{ tagName: string; WebComponent: typeof HTMLElement }> {
  return components.map(({ component, config, framework }) => ({
    tagName: config.tagName,
    WebComponent: transformComponent(component, config, framework)
  }));
}

// 自动注册API
export function autoRegister(
  components: Array<{ 
    component: any; 
    config: ComponentConfig; 
    framework: ComponentFramework 
  }>
): void {
  components.forEach(({ component, config, framework }) => {
    transformAndRegister(component, config, framework);
  });
}

// 工具函数
export function isRegistered(tagName: string): boolean {
  return !!customElements.get(tagName);
}

export function unregister(tagName: string): void {
  // Note: 浏览器不支持直接取消注册Web Components
  // 这里只是提供接口，实际实现可能需要其他方法
  console.warn(`Cannot unregister custom element: ${tagName}. Browser does not support unregistering custom elements.`);
}

// 获取注册表实例
export function getRegistry(): ComponentTransformerRegistry {
  return registry;
}
