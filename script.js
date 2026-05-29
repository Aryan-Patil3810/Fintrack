const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

// Add Transaction
function addTransaction(e) {
  e.preventDefault();

  // Get form values
  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const type = document.getElementById("transaction-type").value;

  // Validation
  if (description === "" || isNaN(amount)) {
    return;
  }

  // Create transaction object
  const transaction = {
    id: Date.now(),
    description,
    amount,
    type,
  };

  transactions.push(transaction);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();

  transactionFormEl.reset();
}

function updateTransactionList() {
  transactionListEl.innerHTML = "";

  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionListEl.appendChild(transactionEl);
  });
}

// Create Transaction Element
function createTransactionElement(transaction) {
  const li = document.createElement("li");

  li.classList.add("transaction");
  li.classList.add(transaction.type);

  li.innerHTML = `
    <span>${transaction.description}</span>

    <span>
      ${transaction.type === "income" ? "+" : "-"}
      ${formatCurrency(transaction.amount)}

      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
        x
      </button>
    </span>
  `;

  return li;
}

// Update Balance Summary
function updateSummary() {

  // Total Income
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  // Total Expense
  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  // Balance
  const balance = income - expenses;

  // Update UI
  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expenses);
}

function formatCurrency(number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(number);
}

function removeTransaction(id) {
  // filter out the one we wanted to delete
  transactions = transactions.filter((transaction) => transaction.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();
}

// initial render
updateTransactionList();
updateSummary();



