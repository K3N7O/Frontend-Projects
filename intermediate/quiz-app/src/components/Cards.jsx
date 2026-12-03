import { useState } from "react";

export default function Cards({
  question,
  handleClick,
  answer,
  setScore,
  correct,
  current,
}) {
  function checkAnswer(index) {
    const rightAnswer = question.data[question.id - 1].answer;
    const right = index === rightAnswer;
    answer.handleAnswered(true);
    right && setScore((prev) => prev + 1) & correct.setCorrect(true);
  }
  return (
    <div className="">
      <h2>
        Question {question.id} of {question.data.length}
      </h2>

      <h3>{question.data[question.id - 1].question}</h3>

      {question.data[question.id - 1].options.map((option, index) => (
        <button
          key={index}
          onClick={() => checkAnswer(index)}
          disabled={answer.hasAnswered}
        >
          {option}
        </button>
      ))}

      {answer.hasAnswered &&
        (correct.isCorrect ? (
          <div>
            <h4>Correct!</h4>
            <p>{question.data[question.id - 1].explanation}</p>
          </div>
        ) : (
          <h4>Wrong Answer!</h4>
        ))}

      {answer.hasAnswered &&
        (current === question.data.length - 1 ? (
          <div>
            <h1>End</h1>
            <button onClick={handleClick}>Start Over</button>
          </div>
        ) : (
          <button onClick={handleClick}>Next</button>
        ))}
    </div>
  );
}
