import { useState } from "react";

export default function Cards({
  question,
  handleClick,
  isCorrect,
  setCorrect,
  setScore,
}) {
  function checkAnswer(index) {
    const answer = question.data[question.id - 1].answer;
    const correct = index === answer;
    setCorrect(correct);
    correct ? setScore((prev) => prev + 1) : setScore((prev) => prev);
  }
  return (
    <div className="">
      <h2>
        Question {question.id} of {question.data.length}
      </h2>

      <h3>{question.data[question.id - 1].question}</h3>

      {question.data[question.id - 1].options.map((option, index) => (
        <button key={index} onClick={() => checkAnswer(index)}>
          {option}
        </button>
      ))}

      <div>
        {isCorrect && <p>{question.data[question.id - 1].explanation}</p>}
        <button onClick={handleClick}>Next</button>
      </div>
    </div>
  );
}
