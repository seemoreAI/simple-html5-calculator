const resultEl = document.getElementById("result");
const expressionEl = document.getElementById("expression");
const opSymbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

let current = "0";      // number being typed / shown
let previous = null;    // stored left operand
let operator = null;    // pending operator
let resetNext = false;  // start a new number on next digit

function format(value, keepTyped = false) {
  if (value === "Error") return value;
  const num = Number(value);
  if (!isFinite(num)) return "Error";
  // Keep what the user is typing (e.g. "0." or "2.50") as-is
  if (keepTyped) return value;
  // Round off floating-point noise (0.1 + 0.2 -> 0.3)
  return String(parseFloat(num.toPrecision(12)));
}

function render() {
  resultEl.textContent = format(current, !resetNext);
  expressionEl.textContent =
    previous !== null && operator ? `${format(previous)} ${opSymbols[operator]}` : "";
  document.querySelectorAll(".key.op").forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.op === operator && resetNext)
  );
}

function compute(a, b, op) {
  a = Number(a);
  b = Number(b);
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Error" : a / b;
  }
}

function inputDigit(d) {
  if (current === "Error" || resetNext) {
    current = d;
    resetNext = false;
  } else {
    current = current === "0" ? d : current + d;
  }
}

function inputDecimal() {
  if (current === "Error" || resetNext) {
    current = "0.";
    resetNext = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
}

function setOperator(op) {
  if (current === "Error") return;
  if (operator && !resetNext) {
    const r = compute(previous, current, operator);
    if (r === "Error") return showError();
    current = String(r);
  }
  previous = current;
  operator = op;
  resetNext = true;
}

function equals() {
  if (!operator || current === "Error") return;
  const r = compute(previous, current, operator);
  if (r === "Error") return showError();
  current = String(r);
  previous = null;
  operator = null;
  resetNext = true;
}

function showError() {
  current = "Error";
  previous = null;
  operator = null;
  resetNext = true;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
}

function toggleSign() {
  if (current === "Error" || current === "0") return;
  current = current.startsWith("-") ? current.slice(1) : "-" + current;
}

function percent() {
  if (current === "Error") return;
  current = String(Number(current) / 100);
  resetNext = true;
}

function backspace() {
  if (resetNext || current === "Error") return;
  current = current.length > 1 && current !== "-0" ? current.slice(0, -1) : "0";
  if (current === "-") current = "0";
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { digit, op, action } = btn.dataset;

  if (digit !== undefined) inputDigit(digit);
  else if (op) setOperator(op);
  else if (action === "decimal") inputDecimal();
  else if (action === "equals") equals();
  else if (action === "clear") clearAll();
  else if (action === "sign") toggleSign();
  else if (action === "percent") percent();

  render();
});

document.addEventListener("keydown", (e) => {
  const k = e.key;
  if (/^[0-9]$/.test(k)) inputDigit(k);
  else if (["+", "-", "*", "/"].includes(k)) setOperator(k);
  else if (k === "." || k === ",") inputDecimal();
  else if (k === "Enter" || k === "=") { e.preventDefault(); equals(); }
  else if (k === "Escape") clearAll();
  else if (k === "Backspace") backspace();
  else if (k === "%") percent();
  else return;
  render();
});

render();
