export default function Menu({ handleStart }) {
  return (
    <div className="menu">
      <h1>Simple Trivia App</h1>
      <p>The topic is all about: Fruits and vegetables.</p>
      <button onClick={handleStart}>Let's Start</button>
    </div>
  );
}
