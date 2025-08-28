import { TransformerPlugin, TransformerRegistry, ComponentFramework } from '../types';

export class ComponentTransformerRegistry implements TransformerRegistry {
  private static instance: ComponentTransformerRegistry;
  private transformers: Map<string, TransformerPlugin> = new Map();

  private constructor() {}

  static getInstance(): ComponentTransformerRegistry {
    if (!ComponentTransformerRegistry.instance) {
      ComponentTransformerRegistry.instance = new ComponentTransformerRegistry();
    }
    return ComponentTransformerRegistry.instance;
  }

  register(plugin: TransformerPlugin): void {
    if (this.transformers.has(plugin.name)) {
      console.warn(`Transformer ${plugin.name} is already registered`);
      return;
    }

    this.transformers.set(plugin.name, plugin);
    console.log(`Registered transformer: ${plugin.name} for ${plugin.framework}`);
  }

  unregister(name: string): void {
    if (this.transformers.delete(name)) {
      console.log(`Unregistered transformer: ${name}`);
    }
  }

  getTransformer(framework: ComponentFramework): TransformerPlugin | undefined {
    for (const transformer of this.transformers.values()) {
      if (transformer.framework === framework) {
        return transformer;
      }
    }
    return undefined;
  }

  listTransformers(): TransformerPlugin[] {
    return Array.from(this.transformers.values());
  }

  clear(): void {
    this.transformers.clear();
  }
}
