import Stateful from "./components/Stateful";
import Stateless from "./components/Stateless";
import { useState } from "react";

function App() {
  const [greet, setGreet] = useState("Hi ");

  function handleClick() {
    setGreet("Heyyy");
  }

  return (
    <>
      <Stateless />
      <Stateful message={greet + "Welcome to my App"} />
      <button onClick={handleClick}>Click Here</button>
    </>
  );
}

export default App;
