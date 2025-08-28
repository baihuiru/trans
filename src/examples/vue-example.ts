import { defineComponent } from 'vue';
import { transformAndRegisterVueComponent } from '../transformers/vue-transformer';
import { ComponentConfig } from '../types';

// 示例Vue组件
const VueCounter = defineComponent({
  name: 'VueCounter',
  props: {
    initialValue: {
      type: Number,
      default: 0,
    },
    step: {
      type: Number,
      default: 1,
    },
  },
  emits: ['change', 'increment', 'decrement'],
  data() {
    return {
      count: this.initialValue,
    };
  },
  methods: {
    increment() {
      this.count += this.step;
      this.$emit('increment', this.count);
      this.$emit('change', this.count);
    },
    decrement() {
      this.count -= this.step;
      this.$emit('decrement', this.count);
      this.$emit('change', this.count);
    },
    reset() {
      this.count = this.initialValue;
      this.$emit('change', this.count);
    },
  },
  template: `
    <div class="counter">
      <button @click="decrement" class="btn btn-secondary">-</button>
      <span class="count">{{ count }}</span>
      <button @click="increment" class="btn btn-primary">+</button>
      <button @click="reset" class="btn btn-reset">Reset</button>
    </div>
  `,
});

// 配置
const counterConfig: ComponentConfig = {
  tagName: 'vue-counter',
  props: {
    initialValue: 0,
    step: 1,
  },
  events: ['change', 'increment', 'decrement'],
  styles: `
    :host {
      display: inline-block;
    }
    
    .counter {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: inherit;
    }
    
    .btn {
      padding: 4px 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    .btn:hover {
      background: #f0f0f0;
    }
    
    .btn-primary {
      background: #1890ff;
      color: white;
      border-color: #1890ff;
    }
    
    .btn-primary:hover {
      background: #40a9ff;
    }
    
    .btn-secondary {
      background: #f0f0f0;
      color: #333;
    }
    
    .btn-reset {
      background: #ff4d4f;
      color: white;
      border-color: #ff4d4f;
    }
    
    .btn-reset:hover {
      background: #ff7875;
    }
    
    .count {
      min-width: 30px;
      text-align: center;
      font-weight: bold;
      font-size: 16px;
    }
  `,
};

// 转换并注册
export const VueCounterWC = transformAndRegisterVueComponent(VueCounter, counterConfig);

export default VueCounterWC;
