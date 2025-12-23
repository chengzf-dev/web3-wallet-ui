/**
 * 实现一个倒计时hooks, 调用方式：const { start, stop, left, status } = useTimeDown(100);
 */

import { useEffect, useRef, useState } from "react"

function useTimeDown(initialTime) {
    const [left, setLeft] = useState(initialTime);
    const [status, setStatus] = useState("idle");
    const timer = useRef(null);

    const clear = ()=> {
        if (timer.current) {
            clearInterval(timer.current);
            timer.current = null;
        }
    }

    const start = () => {
        if (timer.current) return;
         setStatus('running');
         timer.current = setInterval(() => {
            setLeft((prev)=> {
                if (prev <=1) {
                    clear();
                    setStatus("end");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }

    const stop = ()=> {
        clear();
        setStatus('stop')
    }

    const reset = (newTime = initialTime)=> {
        clear();
        setLeft(newTime);
        setStatus("idle");
    }

    useEffect(() => {
        return ()=> {
           clear();
        }
    },[])

    return {
        start,
        stop,
        reset,
        left,
        status
    }
}

export default useTimeDown;