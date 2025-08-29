import React from "react";

function ResultPage({ score }) {
  return (
    <div className="result-page">
      <h2>🎉 Exam Finished!</h2>
      <p>Your Score: {score}</p>
    </div>
  );
}

export default ResultPage;
