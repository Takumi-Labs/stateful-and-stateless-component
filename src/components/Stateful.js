function Stateful() {
  const [word, setWord] = React.useState("Hello");

  return (
    <div>
      <h1>A state value: {word} </h1>
      <h2>A state value: {setWord} </h2>
    </div>
  );
}

export default Stateful;
