import React from 'react';
import { ReactTransformer } from '../src/transformers/react-transformer';
import { ComponentConfig } from '../src/types';

describe('ReactTransformer', () => {
  let transformer: ReactTransformer;
  
  beforeEach(() => {
    transformer = new ReactTransformer();
  });
  
  afterEach(() => {
    // 清理已注册的组件
    const elements = document.querySelectorAll('[data-test-component]');
    elements.forEach(el => el.remove());
  });

  test('should create transformer instance', () => {
    expect(transformer).toBeInstanceOf(ReactTransformer);
    expect(transformer.name).toBe('react-transformer');
    expect(transformer.framework).toBe('react');
  });

  test('should transform React component to Web Component', () => {
    const TestComponent = ({ text }: { text: string }) => (
      React.createElement('div', { 'data-testid': 'test-component' }, text)
    );

    const config: ComponentConfig = {
      tagName: 'test-component',
      props: { text: 'Hello World' }
    };

    const WebComponent = transformer.transform(TestComponent, config);
    
    expect(WebComponent).toBeDefined();
    expect(typeof WebComponent).toBe('function');
  });

  test('should validate component config', () => {
    const TestComponent = () => React.createElement('div', null, 'test');
    
    const invalidConfig: ComponentConfig = {
      tagName: 'invalid', // 缺少连字符
      props: {}
    };

    expect(() => {
      transformer.transform(TestComponent, invalidConfig);
    }).toThrow('Custom element tag name must contain a hyphen');
  });

  test('should register component correctly', () => {
    const TestComponent = () => React.createElement('div', null, 'test');
    
    const config: ComponentConfig = {
      tagName: 'test-register-component',
      props: {}
    };

    const WebComponent = transformer.transformAndRegister(TestComponent, config);
    
    expect(customElements.get('test-register-component')).toBe(WebComponent);
  });

  test('should handle multiple components', () => {
    const Component1 = () => React.createElement('div', null, 'component1');
    const Component2 = () => React.createElement('div', null, 'component2');
    
    const components = [
      {
        component: Component1,
        config: { tagName: 'multi-component-1', props: {} }
      },
      {
        component: Component2,
        config: { tagName: 'multi-component-2', props: {} }
      }
    ];

    const result = transformer.transformMultiple(components);
    
    expect(result).toHaveLength(2);
    expect(result[0].tagName).toBe('multi-component-1');
    expect(result[1].tagName).toBe('multi-component-2');
  });
});
