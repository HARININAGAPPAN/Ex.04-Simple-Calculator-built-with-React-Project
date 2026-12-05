
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } else if (value === "DEL") {
      setDisplay(display.slice(0, -1));
    } else if (value === "=") {
      try {
        if (!/^[0-9+\-*/.() ]+$/.test(display)) {
          setDisplay("Error");
          return;
        }
        const result = Function('"use strict"; return (' + display + ')')();
        setDisplay(Number.isFinite(result) ? String(result) : "Error");
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", 
  ];

  return (
    <div className="container">
      <h1>Simple Calculator</h1>

      <div className="calculator">
        <input
          type="text"
          value={display}
          readOnly
          placeholder="0"
        />

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={
                ["+", "-", "*", "/", "="].includes(btn)
                  ? "operator"
                  : btn === "C" || btn === "DEL"
                  ? "clear"
                  : ""
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      <footer>
        <p>Name: Harini N</p>
        <p>Register Number: 212223040057</p>
      </footer>
    </div>
  );
}

export default App;
