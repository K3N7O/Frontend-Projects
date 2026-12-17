import { useEffect, useState } from "react";

export default function Cards({
  question,
  handleClick,
  answer,
  setScore,
  correct,
  current,
  timeTick,
  choose
}) {


  useEffect(() => {
    if (!answer.hasAnswered) {
      const timer = setInterval(() => {
        timeTick.setTime((prev) => Math.max(prev - 1, 0));
      }, 1000);

      return () => {
        clearInterval(timer);
      };
    }
  }, [answer.hasAnswered, current]);

  useEffect(() => {
    if (timeTick.time === 0) {
      setScore((prev) => Math.max(prev - 1, 0));
      answer.handleAnswered(true);

      if (current === question.data.length - 1) {
        return;
      }

      const timeOut = setTimeout(handleClick, 1750);

      return () => {
        clearTimeout(timeOut);
      };
    }
  }, [timeTick.time]);

  const minutes = Math.floor(timeTick.time / 60);
  const seconds = timeTick.time % 60;
  
  const rightAnswer = question.data[question.id - 1].answer;
  
  // Checking if the answer is correct or not
  function checkAnswer(index) {
    const right = index === rightAnswer;
    
    choose.setChosen(index)
    
    answer.handleAnswered(true);
    if (right) {
      setScore((prev) => Math.max(prev, 0) + 1);
      correct.setCorrect(true);
    }
  }

  // Picking an option adds a selector and a indicator which is wrong or correct
  function getClasses(index){
    if (!answer.hasAnswered) return '';

    const isPicked = index === choose.chosen
    const isRight = index === rightAnswer

    return `${isRight ? 'correct' : ''} ${isPicked && !isRight ? 'wrong' : ''} ${isPicked ? 'picked' : ''}`
  }

  let message;
  if (timeTick.time === 0) {
    message = "Timed out!";
  } else if (correct.isCorrect){
     message = "Correct!"
  }else {
    message = "Wrong answer...";
  }

  return (
    <div className="card-container">
    <div className="question-timer">
      <p>
        Question {question.id} of {question.data.length}
      </p>
      <span>
        {minutes}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
      <h3>{question.data[question.id - 1].question}</h3>
      <div className="options">
        {question.data[question.id - 1].options.map((option, index) => (
          <button
            key={index}
            onClick={() => checkAnswer(index)}
            disabled={answer.hasAnswered}
            className={getClasses(index)}
          >
            {option}
          </button>
        ))}
      </div>

      <div>
        {answer.hasAnswered &&
            <div className="correct-feedback">
              <h3 style={{fontStyle: 'italic'}}>{message}</h3>
              <p>{question.data[question.id - 1].explanation}</p>
            </div>
          }
      </div>

      <div className="navigation">
        {answer.hasAnswered &&
          (current === question.data.length - 1 ? (
            <div>
              <h1>Quiz Finished</h1>
            </div>
          ) : (
            <button onClick={handleClick}>Next</button>
          ))}
      </div>
    </div>
  );
}
