import { use, useState, useEffect } from "react";
import Menu from "./components/Menu.jsx";
import Cards from "./components/Cards.jsx";
import Result from "./components/Result.jsx";
import "./App.css";
import data from "./json/quiz.json";

function App() {
  // States and values for handling scores and answers
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [hasAnswered, handleAnswered] = useState(false);
  const [isCorrect, setCorrect] = useState(false);

  //  -- For Display
  const [display, setDisplay] = useState(false);
  const [chosen, setChosen] = useState("");

  // Time values
  const limit = 60;
  const [time, setTime] = useState(limit);

  // Handle function to move on the next question...
  function handleProceed() {
    setCurrent((prev) => (prev + 1) % data.length);
    handleAnswered(false);
    setCorrect(false);
    setChosen(null);
    setTime(limit);

    // Simple statement for restarting the quiz
    if (current === data.length - 1) {
      setScore(0);
    }
  }

  function handleDisplay() {
    setDisplay((prev) => !prev);
  }
  function handleQuiz() {
    setDisplay((prev) => !prev);
    handleProceed();
  }

  return (
    <>
      {!display && <Menu handleStart={handleDisplay}></Menu>}

      {current === data.length - 1 && hasAnswered && (
        <Result
          score={score}
          handleClick={handleProceed}
          back={handleQuiz}
        ></Result>
      )}

      {display && (
        <Cards
          question={{ data, id: data[current].id }}
          handleClick={handleProceed}
          answer={{ hasAnswered, handleAnswered }}
          setScore={setScore}
          correct={{ isCorrect, setCorrect }}
          current={current}
          timeTick={{ time, setTime }}
          choose={{ chosen, setChosen }}
        ></Cards>
      )}
    </>
  );
}

export default App;
