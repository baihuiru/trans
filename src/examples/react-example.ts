import React from 'react';
import { transformAndRegisterReactComponent } from '../transformers/react-transformer';
import { ComponentConfig } from '../types';

// 示例React组件
interface ButtonProps {
  text: string;
  type?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
}

const ReactButton: React.FC<ButtonProps> = ({
  text,
  type = 'primary',
  disabled = false,
  onClick,
}) => {
  return React.createElement(
    'button',
    {
      className: `btn btn-${type}`,
      disabled: disabled,
      onClick: onClick,
      style: {
        padding: '8px 16px',
        border: 'none',
        borderRadius: '4px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        backgroundColor: type === 'primary' ? '#1890ff' : '#f0f0f0',
        color: type === 'primary' ? 'white' : '#333',
        opacity: disabled ? 0.6 : 1,
      },
    },
    text
  );
};

// 配置
const buttonConfig: ComponentConfig = {
  tagName: 'react-button',
  props: {
    text: 'Click me',
    type: 'primary',
    disabled: false,
  },
  events: ['click'],
  styles: `
    :host {
      display: inline-block;
    }
    
    .btn {
      font-family: inherit;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    .btn:hover:not(:disabled) {
      opacity: 0.8;
    }
  `,
};

// 转换并注册
export const ReactButtonWC = transformAndRegisterReactComponent(ReactButton, buttonConfig);

export default ReactButtonWC;
