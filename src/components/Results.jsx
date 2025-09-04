import React from 'react';

const Results = ({ score, totalQuestions, onRestart }) => {
  return (
    <div className="results-container">
      <h2>Quiz Completed!</h2>
      <p>Your final score is: <strong>{score}</strong> out of <strong>{totalQuestions}</strong></p>
      <button className="restart-btn" onClick={onRestart}>Restart Quiz</button>
    </div>
  );
};

export default Results;