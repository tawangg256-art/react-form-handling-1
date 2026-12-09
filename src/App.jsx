import "./App.css";
import { useState } from "react";

function App() {

  const [message, setMessage] = useState("greeting message");
  const [input, setInput] = useState("");

  function handleChange(e) {
  setInput(e.target.value);
}

function handleClick() {
  setMessage(input);
}
  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={input} onChange={handleChange} />
      </div>

      <div className="buttons">
        <button onClick={handleClick}>Update text</button>
      </div>
    </div>
  );
}

export default App;
