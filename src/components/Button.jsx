function Button({ text }) {
  function handleClick() {
    console.log("Button clicked! You did it!");
  }

  return (
    <button onClick={handleClick}>
      {text}
    </button>
  );
}

export default Button;