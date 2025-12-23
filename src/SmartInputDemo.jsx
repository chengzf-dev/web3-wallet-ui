import { useState, useRef } from 'react';
import SmartInput from './component/SmartInput';

export default function SmartInputDemo() {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  const containerStyle = {
    padding: '20px',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#f9f9f9',
  };

  const sectionStyle = {
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  };

  const buttonStyle = {
    padding: '8px 16px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  };

  return (
    <div style={containerStyle}>
      <h3>SmartInput Demo</h3>
      
      <div style={sectionStyle}>
        <span>受控组件:</span>
        <SmartInput value={text} onChange={setText} />
        <span style={{ fontSize: '14px', color: '#666' }}>当前值: {text}</span>
      </div>

      <div style={sectionStyle}>
        <span>非受控组件:</span>
        <SmartInput defaultValue="hello" ref={inputRef} />
        <button 
          style={buttonStyle}
          onClick={() => {
            if (inputRef.current) {
              const val = inputRef.current.getValue();
              console.log('Input value:', val);
              alert(`当前值: ${val}`);
            }
          }}
        >
          获取值并聚焦
        </button>
      </div>
    </div>
  );
}
