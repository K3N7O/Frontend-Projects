export default function Result({ score, handleClick, back }) {
  return (
    <div className="result">
      <div>Your Score: {score}</div>

      <div>
        <button onClick={handleClick}>Restart Quiz</button>
        <button onClick={back}>Back To Menu</button>
      </div>
    </div>
  );
}
