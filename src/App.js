import Stateful from "./components/Stateful";
import Stateless from "./components/Stateless";

function App() {
  const [greet, setGreet] = React.useState("Hello");

  return (
    <>
      <Stateless />
      <Stateful message={greet + "Welcome to my App"} />
    </>
  );
}

export default App;
