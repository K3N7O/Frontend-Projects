import { use, useState, useEffect } from "react";
import Menu from "./components/Menu.jsx";
import Cards from "./components/Cards.jsx";
import Result from "./components/Result.jsx";
import "./App.css";
import data from "./json/quiz.json";

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [hasAnswered, handleAnswered] = useState(false);
  const [isCorrect, setCorrect] = useState(false);
  const limit = 60;
  const [time, setTime] = useState(limit);
  function handleProceed() {
    setCurrent((prev) => (prev + 1) % data.length);
    handleAnswered(false);
    setCorrect(false);
    setTime(limit);
    if (current === data.length - 1) {
      setScore(0);
    }
  }

  return (
    <>
      <Menu></Menu>
      <Cards
        question={{ data, id: data[current].id }}
        handleClick={handleProceed}
        answer={{ hasAnswered, handleAnswered }}
        setScore={setScore}
        correct={{ isCorrect, setCorrect }}
        current={current}
        timeTick={{ time, setTime }}
      ></Cards>
      <Result score={score}></Result>
    </>
  );
}

export default App;
