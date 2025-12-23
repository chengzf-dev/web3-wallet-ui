import React from "react";
import useTimeDown from "./hooks/useTimeDown";
export default function CountDown() {
  const { left, start, stop, reset, status } = useTimeDown(10);

  return (
    <div style={{ padding: 20, fontSize: 20 }}>
      <h2>倒计时示例</h2>

      <p>剩余时间：{left}s</p>
      <p>状态：{status}</p>

      <button onClick={start}>开始</button>
      <button onClick={stop} style={{ marginLeft: 10 }}>暂停</button>
      <button onClick={() => reset()} style={{ marginLeft: 10 }}>重置</button>
    </div>
  );
}