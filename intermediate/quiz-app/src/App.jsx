import { use, useState } from "react";
import Menu from "./components/Menu.jsx";
import Cards from "./components/Cards.jsx";
import "./App.css";
import data from "./json/quiz.json";

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(false);
  const [isCorrect, setCorrect] = useState(false);

  function handleProceed() {
    setCurrent((prev) => (prev + 1) % data.length);
    setCorrect(false);
  }

  return (
    <>
      <Menu></Menu>
      <Cards
        question={{ data, id: data[current].id }}
        handleClick={handleProceed}
        isCorrect={isCorrect}
        setCorrect={setCorrect}
      ></Cards>
    </>
  );
}

export default App;
