export interface ComponentConfig {
  tagName: string;
  props?: Record<string, any>;
  events?: string[];
  styles?: string;
  shadow?: boolean;
  attributes?: Record<string, string>;
}

export interface TransformerOptions {
  framework: 'react' | 'vue';
  component: any;
  config: ComponentConfig;
}

export interface WebComponentInstance {
  tagName: string;
  WebComponent: typeof HTMLElement;
  register(): void;
  unregister(): void;
}

export type ComponentFramework = 'react' | 'vue';

export interface TransformerPlugin {
  name: string;
  framework: ComponentFramework;
  transform(component: any, config: ComponentConfig): typeof HTMLElement;
}

export interface TransformerRegistry {
  register(plugin: TransformerPlugin): void;
  unregister(name: string): void;
  getTransformer(framework: ComponentFramework): TransformerPlugin | undefined;
  listTransformers(): TransformerPlugin[];
}
