import React from 'react';

const Quiz = ({ question, onAnswerClick, questionNumber, totalQuestions }) => {
  return (
    <div className="quiz-container">
      <div className="question-header">
        <span>Question {questionNumber} of {totalQuestions}</span>
      </div>
      <h2 className="question-text">{question.question}</h2>
      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className="option-btn"
            onClick={() => onAnswerClick(option === question.correctAnswer)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;