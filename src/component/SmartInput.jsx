/**
 * ## **题目：实现双模式 Input 组件**

**要求**：实现一个 `SmartInput` 组件，同时支持**受控模式**和**非受控模式**

### **功能要求**

1. **基础功能**：
    - 支持 `value` + `onChange`（受控模式）
    - 支持 `defaultValue`（非受控模式）
2. **方法支持**：
    - 提供 `getValue()` 方法获取当前值（非受控时有用）

### **使用示例**

### **jsx**

`<SmartInput value={text} onChange={setText} />`

`<SmartInput defaultValue="hello" ref={inputRef} />`

`inputRef.current.getValue()>`

 */
import { useState, useImperativeHandle, forwardRef, useRef } from "react";

const SmartInput = forwardRef(({ value, onChange, defaultValue }, ref) => {
    const inputRef = useRef(null);
    const onInputChange = (e) => {
        onChange?.(e.target.value);
    }

    useImperativeHandle(ref, () => {
        return {
            getValue: () => inputRef.current.value,
            focus: () => inputRef.current.focus()
        }
    })

    return <>
        <input ref={inputRef} defaultValue={defaultValue} value={value} onChange={onInputChange}></input>
    </>
 })
 export default SmartInput;