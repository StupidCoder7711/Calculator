const display = document.getElementById("display");
const keys = document.querySelectorAll(".key, .key-op");
const equalsBtn = document.getElementById("equals");

let current = "0";
let previous = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
  display.textContent = current;
}

function inputDigit(d) {
  if (resetNext) {
    current = d;
    resetNext = false;
  } else {
    current = current === "0" ? d : current + d;
  }
}

function inputDot() {
  if (resetNext) {
    current = "0.";
    resetNext = false;
    return;
  }

  if (!current.includes(".")) {
    current += ".";
  }
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
}

function compute(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "Error" : a / b;
    default:
      return b;
  }
}

function chooseOperator(nextOp) {
  const value = parseFloat(current);

  if (previous === null) {
    previous = value;
  } else if (!resetNext) {
    const result = compute(previous, value, operator);
    current = String(result);
    previous = result;
  }

  operator = nextOp;
  resetNext = true;
}

function equals() {
  if (operator === null || previous === null) return;

  const value = parseFloat(current);
  const result = compute(previous, value, operator);

  current = String(result);
  previous = null;
  operator = null;
  resetNext = true;
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const value = key.dataset.key;

    if (key.classList.contains("clear")) {
      clearAll();
    } else if (key.classList.contains("key-op")) {
      chooseOperator(value);
    } else if (value === ".") {
      inputDot();
    } else {
      inputDigit(value);
    }

    updateDisplay();
  });
});

equalsBtn.addEventListener("click", () => {
  equals();
  updateDisplay();
});

updateDisplay();