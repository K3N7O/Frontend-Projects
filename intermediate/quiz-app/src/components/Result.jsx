export default function Result({ score, handleClick, back }) {
  return (
    <div className="result">
      <h2>You Scored: {score}</h2>
      <button onClick={handleClick}>Restart Quiz</button>
      <button onClick={back}>Back To Menu</button>
    </div>
  );
}
