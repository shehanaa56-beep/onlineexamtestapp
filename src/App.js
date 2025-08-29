import React, { useState } from "react";
import QuizPage from "./QuizPage";
import Timer from "./Timer";
import ResultPage from "./ResultPage";
import { useTimer } from "./useTimer";
import "./App.css";

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSubmit = (answer) => {
    if (answer === "4") setScore(1);
    setSubmitted(true);
  };

  const { timeLeft, start, pause, reset } = useTimer(30, () => setSubmitted(true)); 
  // ⏳ 30 seconds timer, auto-submit when time runs out

  return (
    <div className="app">
      <h1>🎓 Online Exam/Test App</h1>
      {!submitted ? (
        <>
          <Timer timeLeft={timeLeft} />
          <QuizPage onSubmit={handleSubmit} />
          <div className="controls">
            <button onClick={start}>Start</button>
            <button onClick={pause}>Pause</button>
            <button onClick={reset}>Reset</button>
          </div>
        </>
      ) : (
        <ResultPage score={score} />
      )}
    </div>
  );
}

export default App;
