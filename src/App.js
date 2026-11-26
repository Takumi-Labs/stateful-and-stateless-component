import Stateful from "./components/Stateful";
import Stateless from "./components/Stateless";
import { useState } from "react";
import InputComponent from "./components/Input";

function App() {
  const [greet, setGreet] = useState("Hi ");

  function handleClick() {
    setGreet("Heyyy ");
  }

  return (
    <>
      <Stateless />
      <Stateful message={greet + "Welcome to my App"} />
      <button onClick={handleClick}>Click Here</button>
      <InputComponent />
    </>
  );
}

export default App;
