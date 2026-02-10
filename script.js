const calculations = [];

// Validate inputs
function validateInputs(principal, profit, months) {
  const errors = [];
  if(principal <= 0 || isNaN(principal)) errors.push("Fadlan geli principal sax ah.");
  if(profit < 0 || isNaN(profit)) errors.push("Fadlan geli profit fee sax ah.");
  if(months <= 0 || isNaN(months)) errors.push("Fadlan geli mudada bilaha saxda ah.");
  return errors;
}

// Calculate monthly payment
function calculateMonthlyPayment(principal, profit, months) {
  return (principal + profit) / months;
}

// Render history
function renderHistory() {
  const historyDiv = document.getElementById("history");
  historyDiv.innerHTML = ""; // Clear previous

  calculations.forEach((calc, index) => {
    const item = document.createElement("div");
    item.className = "history-item";
    item.innerHTML = `
      <div><strong>${calc.date}</strong></div>
      <div>Principal: $${calc.principal}</div>
      <div>Profit: $${calc.profit}</div>
      <div>Months: ${calc.months}</div>
      <div>Monthly Payment: $${calc.monthlyPayment}</div>
      <button onclick="deleteCalculation(${index})">Delete</button>
    `;
    historyDiv.appendChild(item);
  });
}

// Delete calculation
function deleteCalculation(index) {
  calculations.splice(index, 1);
  renderHistory();
}

// Button event
document.getElementById("calculateBtn").addEventListener("click", function() {
  const principal = parseFloat(document.getElementById("principal").value);
  const profit = parseFloat(document.getElementById("profit").value);
  const months = parseInt(document.getElementById("months").value);

  const errorMsg = document.getElementById("errorMsg");
  const resultDiv = document.getElementById("result");
  errorMsg.textContent = "";
  resultDiv.innerHTML = "<h3>Result:</h3>";

  const errors = validateInputs(principal, profit, months);
  if(errors.length > 0){
    errorMsg.textContent = errors.join(" ");
    return;
  }

  const monthlyPayment = calculateMonthlyPayment(principal, profit, months).toFixed(2);

  const now = new Date();
  const dateString = now.toLocaleString();
  const calcObj = { principal, profit, months, monthlyPayment, date: dateString };
  calculations.push(calcObj);

  // Display result
  resultDiv.innerHTML += `
    <p>Lacagta Bil Kasta: $${monthlyPayment}</p>
    <p>Total Payment: $${(principal + profit).toFixed(2)}</p>
    <p>Calculations Done: ${calculations.length}</p>
  `;

  renderHistory();
});
