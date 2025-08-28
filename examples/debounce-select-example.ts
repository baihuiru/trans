import React from 'react';
import { transformAndRegisterReactComponent } from '../src/index';

// 从你的项目中导入DebounceSelect组件
// 这里我们创建一个简化版本作为示例
interface DebounceSelectProps {
  fetchOptions: (search: string) => Promise<any[]>;
  debounceTimeout?: number;
  searchOrigin?: boolean;
  autoFetch?: boolean;
  placeholder?: string;
  onChange?: (value: any) => void;
  onSearch?: (value: string) => void;
}

const DebounceSelect: React.FC<DebounceSelectProps> = ({
  fetchOptions,
  debounceTimeout = 200,
  searchOrigin = false,
  autoFetch = false,
  placeholder = '请选择...',
  onChange,
  onSearch
}) => {
  const [loading, setLoading] = React.useState(false);
  const [options, setOptions] = React.useState<any[]>([]);
  const [searchValue, setSearchValue] = React.useState('');
  const debounceRef = React.useRef<NodeJS.Timeout>();

  const handleSearch = React.useCallback(async (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const newOptions = await fetchOptions(value);
        setOptions(newOptions);
        onSearch?.(value);
      } catch (error) {
        console.error('Failed to fetch options:', error);
      } finally {
        setLoading(false);
      }
    }, debounceTimeout);
  }, [fetchOptions, debounceTimeout, onSearch]);

  React.useEffect(() => {
    if (autoFetch) {
      handleSearch('');
    }
  }, [autoFetch, handleSearch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    
    if (searchOrigin) {
      handleSearch(value);
    }
  };

  const handleOptionClick = (option: any) => {
    setSearchValue(option.label);
    onChange?.(option.value);
  };

  return React.createElement(
    'div',
    { style: { position: 'relative', width: '100%' } },
    React.createElement('input', {
      type: 'text',
      value: searchValue,
      onChange: handleInputChange,
      placeholder: placeholder,
      style: {
        width: '100%',
        padding: '8px 12px',
        border: '1px solid #d9d9d9',
        borderRadius: '6px',
        fontSize: '14px',
        outline: 'none'
      }
    }),
    
    loading && React.createElement(
      'div',
      { style: { padding: '8px 12px', fontSize: '12px', color: '#666' } },
      '加载中...'
    ),
    
    options.length > 0 && React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'white',
          border: '1px solid #d9d9d9',
          borderTop: 'none',
          borderRadius: '0 0 6px 6px',
          maxHeight: '200px',
          overflowY: 'auto',
          zIndex: 1000
        }
      },
      options.map((option, index) =>
        React.createElement(
          'div',
          {
            key: option.key || index,
            onClick: () => handleOptionClick(option),
            style: {
              padding: '8px 12px',
              cursor: 'pointer',
              borderBottom: index < options.length - 1 ? '1px solid #f0f0f0' : 'none'
            },
            onMouseEnter: (e) => {
              e.currentTarget.style.background = '#f5f5f5';
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.background = 'white';
            }
          },
          option.label
        )
      )
    )
  );
};

// 配置
const debounceSelectConfig = {
  tagName: 'debounce-select',
  props: {
    placeholder: '请选择...',
    debounceTimeout: 200,
    searchOrigin: false,
    autoFetch: true
  },
  events: ['change', 'search'],
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `
};

// 转换并注册
export const DebounceSelectWC = transformAndRegisterReactComponent(
  DebounceSelect, 
  debounceSelectConfig
);

// 使用示例
export function setupDebounceSelectExample() {
  const container = document.createElement('div');
  container.innerHTML = `
    <h3>DebounceSelect Web Component 示例</h3>
    <debounce-select placeholder="搜索选项..." search-origin="true"></debounce-select>
    <div id="debounce-log" style="margin-top: 10px; padding: 10px; background: #f5f5f5; border-radius: 4px;">
      事件日志...
    </div>
  `;
  
  document.body.appendChild(container);
  
  const debounceSelect = container.querySelector('debounce-select') as any;
  const log = container.querySelector('#debounce-log') as HTMLElement;
  
  // 设置fetchOptions函数
  debounceSelect.fetchOptions = async (search: string) => {
    // 模拟API调用
    const mockData = [
      { key: '1', label: '选项1', value: 'option1' },
      { key: '2', label: '选项2', value: 'option2' },
      { key: '3', label: '选项3', value: 'option3' },
      { key: '4', label: '高级选项', value: 'advanced' },
      { key: '5', label: '特殊选项', value: 'special' },
    ];
    
    if (search) {
      return mockData.filter(item => 
        item.label.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return mockData;
  };
  
  // 监听事件
  debounceSelect.addEventListener('change', (e: CustomEvent) => {
    log.innerHTML += `<br>选择变化: ${JSON.stringify(e.detail)}`;
  });
  
  debounceSelect.addEventListener('search', (e: CustomEvent) => {
    log.innerHTML += `<br>搜索: ${e.detail}`;
  });
}

export default DebounceSelectWC;
