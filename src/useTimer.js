import { useState, useEffect, useRef } from "react";

export const useTimer = (initialTime, onTimeUp) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft]); // ✅ include timeLeft here

  useEffect(() => {
    if (timeLeft === 0) {
      clearInterval(timerRef.current);
      setIsRunning(false);
      if (onTimeUp) onTimeUp(); // auto-submit when time is up
    }
  }, [timeLeft, onTimeUp]);

  const start = () => setIsRunning(true);
  const pause = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
  };
  const reset = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
    setTimeLeft(initialTime);
  };

  return { timeLeft, isRunning, start, pause, reset };
};

