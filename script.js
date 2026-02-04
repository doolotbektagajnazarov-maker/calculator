// ===== DOM элементтер =====
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// ===== Переменные =====
let first = "";
let operator = "";
let second = "";

// ===== Экран жаңыртуу =====
function updateDisplay() {
  display.value = first + operator + second;
}

// ===== Эсептөө (eval жок) =====
function calculate() {
  const a = Number(first);
  const b = Number(second);
  let result = 0;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = a / b;

  first = String(result);
  operator = "";
  second = "";
}

// ===== Ар бир кнопкага событие =====
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "C") {
      first = "";
      operator = "";
      second = "";
    } else if (value === "=") {
      if (first && operator && second) {
        calculate();
      }
    } else if (
      value === "+" ||
      value === "-" ||
      value === "*" ||
      value === "/" 
    ) {
      operator = value;
    } else {
      if (!operator) first += value;
      else second += value;
    }

    updateDisplay();
  });
});
