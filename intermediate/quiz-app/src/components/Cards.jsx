import { useEffect } from "react";

export default function Cards({
  question,
  handleClick,
  answer,
  setScore,
  correct,
  current,
  timeTick,
}) {

  const [chosen, setChosen] = useState(null)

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
  
  function checkAnswer(index) {
    const right = index === rightAnswer;
    answer.handleAnswered(true);
    if (right) {
      setScore((prev) => Math.max(prev, 0) + 1);
      correct.setCorrect(true);
    }
  }

  let message;
  if (timeTick.time === 0) {
    message = "Timed out";
  } else {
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
            className={answer.hasAnswered && (rightAnswer === index ? "correct" : 'wrong')}
          >
            {option}
          </button>
        ))}
      </div>

      <div>
        {answer.hasAnswered &&
          (correct.isCorrect ? (
            <div className="correct-feedback">
              <h4>Correct!</h4>
              <p>{question.data[question.id - 1].explanation}</p>
            </div>
          ) : (
            <h4 className="feedback">{message}</h4>
          ))}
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
