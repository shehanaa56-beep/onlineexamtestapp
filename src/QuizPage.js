import React, { useState } from "react";

function QuizPage({ onSubmit }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    onSubmit(answer);
  };

  return (
    <div className="quiz-page">
      <h2>Question 1: What is 2 + 2?</h2>
      <input
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Enter your answer"
      />
      <button onClick={handleSubmit}>Submit Answer</button>
    </div>
  );
}

export default QuizPage;
