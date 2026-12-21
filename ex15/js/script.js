const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.getElementById("keypad");

const OPERATORS = ["+", "−", "×", "÷"];
let expression = "";
let justEvaluated = false;

function evaluateExpression(raw) {
  const openCount = (raw.match(/\(/g) || []).length;
  const closeCount = (raw.match(/\)/g) || []).length;
  const balanced = raw + ")".repeat(Math.max(0, openCount - closeCount));

  const tokens = balanced.match(/\d+\.?\d*|\.\d+|[+−×÷%()]/g);
  if (!tokens || tokens.join("") !== balanced) {
    throw new Error("Biểu thức không hợp lệ");
  }

  let index = 0;

  function parseAddSub() {
    let left = parseMulDiv();
    while (tokens[index] === "+" || tokens[index] === "−") {
      const op = tokens[index++];
      const right = parseMulDiv();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv() {
    let left = parseUnary();
    while (tokens[index] === "×" || tokens[index] === "÷") {
      const op = tokens[index++];
      const right = parseUnary();
      if (op === "÷" && right === 0) {
        throw new Error("Không thể chia cho 0");
      }
      left = op === "×" ? left * right : left / right;
    }
    return left;
  }

  function parseUnary() {
    if (tokens[index] === "−") {
      index++;
      return -parseUnary();
    }
    if (tokens[index] === "+") {
      index++;
      return parseUnary();
    }
    let val = parsePrimary();
    while (tokens[index] === "%") {
      index++;
      val /= 100;
    }
    return val;
  }

  function parsePrimary() {
    const token = tokens[index++];
    if (token === "(") {
      const val = parseAddSub();
      if (tokens[index++] !== ")") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }
      return val;
    }
    const num = parseFloat(token);
    if (Number.isNaN(num)) {
      throw new Error("Giá trị không phải số");
    }
    return num;
  }

  const output = parseAddSub();
  if (index !== tokens.length || !Number.isFinite(output)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  return Number(output.toFixed(10));
}

function updateDisplay() {
  expressionEl.textContent = expression;
  if (expression === "") {
    resultEl.textContent = "0";
    return;
  }
  try {
    resultEl.textContent = String(evaluateExpression(expression));
  } catch {
    // Keep last valid preview while typing incomplete expression
  }
}

function appendKey(key) {
  const lastChar = expression.slice(-1);
  const isOperator = OPERATORS.includes(key);

  if (justEvaluated) {
    if (!isOperator && key !== "%") {
      expression = "";
    }
    justEvaluated = false;
  }

  if (isOperator && OPERATORS.includes(lastChar)) {
    expression = expression.slice(0, -1) + key;
  } else if (isOperator && expression === "") {
    if (key === "−") {
      expression = key;
    }
  } else if (key === ".") {
    const currentNumber = expression.match(/[\d.]*$/)[0];
    if (!currentNumber.includes(".")) {
      expression += currentNumber === "" ? "0." : ".";
    }
  } else {
    expression += key;
  }

  updateDisplay();
}

function appendParen() {
  const openCount = (expression.match(/\(/g) || []).length;
  const closeCount = (expression.match(/\)/g) || []).length;
  const lastChar = expression.slice(-1);
  const endsWithValue = /[\d)%]/.test(lastChar);

  justEvaluated = false;
  expression += openCount > closeCount && endsWithValue ? ")" : "(";
  updateDisplay();
}

function clearAll() {
  expression = "";
  justEvaluated = false;
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (expression === "") return;
  try {
    const answer = String(evaluateExpression(expression));
    expressionEl.textContent = `${expression} =`;
    resultEl.textContent = answer;
    expression = answer;
    justEvaluated = true;
  } catch {
    resultEl.textContent = "Lỗi";
    expression = "";
  }
}

keypadEl.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const { key, action } = btn.dataset;
  if (key) {
    appendKey(key);
  } else if (action === "clear") {
    clearAll();
  } else if (action === "paren") {
    appendParen();
  } else if (action === "equal") {
    calculate();
  }
});

document.addEventListener("keydown", (event) => {
  const keyMap = { "*": "×", "/": "÷", "-": "−" };
  const k = event.key;

  if (/^[0-9.]$/.test(k) || k === "+" || k === "%") {
    appendKey(k);
  } else if (keyMap[k]) {
    event.preventDefault();
    appendKey(keyMap[k]);
  } else if (k === "(" || k === ")") {
    appendKey(k);
  } else if (k === "Enter" || k === "=") {
    event.preventDefault();
    calculate();
  } else if (k === "Backspace") {
    deleteLast();
  } else if (k === "Escape" || k.toLowerCase() === "c") {
    clearAll();
  }
});

updateDisplay();
