# Ex04 Simple Calculator - React Project

## Date: 05-12-2026

## Name: Harini N

## Reg No: 212223040057

## AIM

To develop a Simple Calculator using React.js with a clean and responsive design, providing basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

### STEP 1

Create a React project using Vite.

### STEP 2

Open VS Code and create a project folder named `mvex04`.

### STEP 3

Open the terminal and run the following commands:

- `npm create vite@latest . -- --template react`
- `npm install`
- `npm run dev`

### STEP 4

Inside the `src/` folder, open `App.jsx` and define the basic structure of the calculator.

### STEP 5

Plan the user interface with a display screen, number buttons (0–9), arithmetic operators (+, -, *, /), clear (C), delete (DEL), and equal (=) buttons.

### STEP 6

Open `App.css` and add styles to design the calculator layout, buttons, display screen, and footer.

### STEP 7

Open `index.css` and apply general styling, background color, and font properties.

### STEP 8

Implement React functionality using the `useState` hook to handle user input and perform arithmetic calculations.

### STEP 9

Run the development server using `npm run dev` and open the local URL in the browser.

### STEP 10

Test the calculator using different arithmetic operations and verify the results.

### STEP 11

Add the student's name and register number in the footer.

### STEP 12

Upload the completed React project to GitHub using Git commands.

## PROGRAM

**App.jsx**
```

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
```

**App.css**
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #e8eef7;
}

.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

h1 {
  color: #172554;
  margin-bottom: 20px;
}

.calculator {
  width: 320px;
  background: #172554;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 8px 20px #0003;
}

input {
  width: 100%;
  height: 65px;
  margin-bottom: 15px;
  border: none;
  border-radius: 8px;
  text-align: right;
  padding: 10px;
  font-size: 25px;
  background: white;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 55px;
  border: none;
  border-radius: 8px;
  font-size: 20px;
  cursor: pointer;
  background: #f1f5f9;
}

button:hover {
  background: #cbd5e1;
}

.operator {
  background: #38bdf8;
  color: white;
}

.clear {
  background: #fb7185;
  color: white;
}

footer {
  margin-top: 25px;
  text-align: center;
  color: #172554;
  font-weight: bold;
  line-height: 1.8;
}
```

**index.css**
```

body {
  margin: 0;
}
```

## OUTPUT
<img width="1916" height="963" alt="image" src="https://github.com/user-attachments/assets/b1130560-b636-49b7-8f3b-b57403193fef" />


## RESULT

Thus, the Simple Calculator application was successfully developed using React.js with basic arithmetic operations, responsive styling, and student details displayed in the footer. The project was uploaded to GitHub successfully.
