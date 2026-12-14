function getNumbers() {
  const n1 = parseFloat(document.getElementById("num1").value) || 0;
  const n2 = parseFloat(document.getElementById("num2").value) || 0;
  return { n1, n2 };
}

function add() {
  const { n1, n2 } = getNumbers();
  document.getElementById("result").innerText = "Result: " + (n1 + n2);
}

function subtract() {
  const { n1, n2 } = getNumbers();
  document.getElementById("result").innerText = "Result: " + (n1 - n2);
}

function multiply() {
  const { n1, n2 } = getNumbers();
  document.getElementById("result").innerText = "Result: " + (n1 * n2);
}

function divide() {
  const { n1, n2 } = getNumbers();
  if (n2 === 0) {
    document.getElementById("result").innerText = "Result: Cannot divide by zero";
    return;
  }
  document.getElementById("result").innerText = "Result: " + (n1 / n2);
}