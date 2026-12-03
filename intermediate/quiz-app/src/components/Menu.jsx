export default function Menu() {
  function handleStart() {
    console.log("start");
  }

  return (
    <div>
      <h1>Simple Trivia App</h1>
      <h2>The topic is all about: Fruits and vegetables.</h2>
      <button onClick={handleStart}>Let's Start</button>
    </div>
  );
}
