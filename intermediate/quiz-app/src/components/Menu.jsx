export default function Menu({ handleStart }) {
  return (
    <div className="">
      <h1>Simple Trivia App</h1>
      <h2>The topic is all about: Fruits and vegetables.</h2>
      <button onClick={handleStart}>Let's Start</button>
    </div>
  );
}
