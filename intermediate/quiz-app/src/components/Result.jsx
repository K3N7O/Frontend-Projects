export default function Result({ score, handleClick, back }) {
  return (
    <>
      <div>Your Score: {score}</div>

      <div>
        <button onClick={handleClick}>Restart Quiz</button>
        <button onClick={back}>Back To Menu</button>
      </div>
    </>
  );
}
