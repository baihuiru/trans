// 简单的使用示例
import { transformAndRegisterReactComponent, transformAndRegisterVueComponent } from './dist/index.esm.js';

console.log('Trans项目构建成功！');
console.log('可以使用以下API：');
console.log('- transformAndRegisterReactComponent');
console.log('- transformAndRegisterVueComponent');
console.log('- transformComponent');
console.log('- autoRegister');

// 示例配置
const sampleConfig = {
  tagName: 'sample-component',
  props: {
    title: 'Hello World',
    count: 0
  },
  events: ['click', 'change'],
  styles: `
    :host {
      display: block;
      padding: 16px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
  `
};

console.log('示例配置:', sampleConfig);
