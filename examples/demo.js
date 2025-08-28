// 示例页面交互逻辑
console.log('Demo page loaded');

// 日志函数
function log(elementId, message) {
  const logElement = document.getElementById(elementId);
  const timestamp = new Date().toLocaleTimeString();
  const logEntry = `[${timestamp}] ${message}`;
  
  if (logElement.textContent === '事件日志将在这里显示...') {
    logElement.textContent = logEntry;
  } else {
    logElement.textContent += '\n' + logEntry;
  }
  
  logElement.scrollTop = logElement.scrollHeight;
}

// React Button 控制
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('react-button');
  const textInput = document.getElementById('button-text');
  const typeSelect = document.getElementById('button-type');
  const disabledCheckbox = document.getElementById('button-disabled');

  if (button) {
    // 监听按钮事件
    button.addEventListener('click', (e) => {
      log('button-log', `按钮被点击! 详情: ${JSON.stringify(e.detail)}`);
    });

    // 控制按钮属性
    textInput?.addEventListener('input', (e) => {
      button.setAttribute('text', e.target.value);
      log('button-log', `更新文本: ${e.target.value}`);
    });

    typeSelect?.addEventListener('change', (e) => {
      button.setAttribute('type', e.target.value);
      log('button-log', `更新类型: ${e.target.value}`);
    });

    disabledCheckbox?.addEventListener('change', (e) => {
      button.setAttribute('disabled', e.target.checked);
      log('button-log', `更新禁用状态: ${e.target.checked}`);
    });
  }

  // Vue Counter 控制
  const counter = document.querySelector('vue-counter');
  const initialInput = document.getElementById('counter-initial');
  const stepInput = document.getElementById('counter-step');

  if (counter) {
    // 监听计数器事件
    counter.addEventListener('change', (e) => {
      log('counter-log', `计数器变化! 新值: ${e.detail}`);
    });

    counter.addEventListener('increment', (e) => {
      log('counter-log', `计数器递增! 当前值: ${e.detail}`);
    });

    counter.addEventListener('decrement', (e) => {
      log('counter-log', `计数器递减! 当前值: ${e.detail}`);
    });

    // 控制计数器属性
    initialInput?.addEventListener('input', (e) => {
      counter.setAttribute('initial-value', e.target.value);
      log('counter-log', `更新初始值: ${e.target.value}`);
    });

    stepInput?.addEventListener('input', (e) => {
      counter.setAttribute('step', e.target.value);
      log('counter-log', `更新步长: ${e.target.value}`);
    });
  }

  // 更新注册的组件数量
  updateRegisteredCount();
  
  // 计算加载时间
  updateLoadTime();
  
  // 内存使用情况
  updateMemoryUsage();
});

// 重置计数器
window.resetCounter = function() {
  const counter = document.querySelector('vue-counter');
  if (counter && typeof counter.reset === 'function') {
    counter.reset();
    log('counter-log', '计数器已重置');
  }
};

// 更新注册的组件数量
function updateRegisteredCount() {
  const registeredElements = [
    'react-button',
    'vue-counter'
  ].filter(tagName => customElements.get(tagName));
  
  document.getElementById('registered-count').textContent = registeredElements.length;
}

// 更新加载时间
function updateLoadTime() {
  if (performance.timing) {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    document.getElementById('load-time').textContent = `${loadTime}ms`;
  } else {
    document.getElementById('load-time').textContent = '不支持';
  }
}

// 更新内存使用情况
function updateMemoryUsage() {
  if (performance.memory) {
    const used = Math.round(performance.memory.usedJSHeapSize / 1024 / 1024 * 100) / 100;
    const total = Math.round(performance.memory.totalJSHeapSize / 1024 / 1024 * 100) / 100;
    document.getElementById('memory-usage').textContent = `${used}MB / ${total}MB`;
  }
}

// 性能测试
window.performanceTest = function() {
  const startTime = performance.now();
  
  log('performance-log', '开始性能测试...');
  
  // 测试创建和销毁组件
  const testContainer = document.createElement('div');
  document.body.appendChild(testContainer);
  
  // 创建多个组件实例
  const componentCount = 100;
  
  for (let i = 0; i < componentCount; i++) {
    const button = document.createElement('react-button');
    button.setAttribute('text', `按钮 ${i}`);
    testContainer.appendChild(button);
    
    const counter = document.createElement('vue-counter');
    counter.setAttribute('initial-value', i);
    testContainer.appendChild(counter);
  }
  
  const createTime = performance.now() - startTime;
  log('performance-log', `创建 ${componentCount * 2} 个组件耗时: ${createTime.toFixed(2)}ms`);
  
  // 清理测试组件
  setTimeout(() => {
    const cleanupStart = performance.now();
    testContainer.remove();
    const cleanupTime = performance.now() - cleanupStart;
    log('performance-log', `清理组件耗时: ${cleanupTime.toFixed(2)}ms`);
    
    const totalTime = performance.now() - startTime;
    log('performance-log', `总测试时间: ${totalTime.toFixed(2)}ms`);
    
    // 更新内存使用情况
    setTimeout(updateMemoryUsage, 100);
  }, 1000);
};

// 定期更新内存使用情况
setInterval(updateMemoryUsage, 5000);
