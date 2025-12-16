const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("money-plus");
const expenseEl = document.getElementById("money-minus");
const transactionListEl = document.getElementById("list");
const formEl = document.getElementById("form");
const textInputEl = document.getElementById("text");
const amountInputEl = document.getElementById("amount");


const initialTransactions = [
  { id: 1, text: "Flower", amount: -20 },
  { id: 2, text: "Salary", amount: 300 },
  { id: 3, text: "Book", amount: -10 },
  { id: 4, text: "Camera", amount: 150 },
];

let transactions = [...initialTransactions];


function generateId() {
  return Math.floor(Math.random() * 100000000);
}


function addTransactionToDOM({ id, text, amount }) {
  const sign = amount < 0 ? "-" : "+";

  const listItem = document.createElement("li");
  listItem.classList.add(amount < 0 ? "minus" : "plus");

  listItem.innerHTML = `
    ${text}
    <span>${sign}$${Math.abs(amount)}</span>
    <button class="delete-btn" onclick="deleteTransaction(${id})">x</button>
  `;

  transactionListEl.appendChild(listItem);
}

function updateSummary() {
  const amounts = transactions.map(transaction => transaction.amount);

  const total = amounts
    .reduce((sum, value) => sum + value, 0)
    .toFixed(2);

  const income = amounts
    .filter(value => value > 0)
    .reduce((sum, value) => sum + value, 0)
    .toFixed(2);

  const expense = (
    amounts
      .filter(value => value < 0)
      .reduce((sum, value) => sum + value, 0) * -1
  ).toFixed(2);

  balanceEl.innerText = `$${total}`;
  incomeEl.innerText = `$${income}`;
  expenseEl.innerText = `$${expense}`;
}

function handleFormSubmit(event) {
  event.preventDefault();

  const text = textInputEl.value.trim();
  const amount = amountInputEl.value.trim();

  if (!text || !amount) {
    alert("Please enter both description and amount");
    return;
  }

  const newTransaction = {
    id: generateId(),
    text,
    amount: Number(amount),
  };

  transactions.push(newTransaction);

  addTransactionToDOM(newTransaction);
  updateSummary();

  textInputEl.value = "";
  amountInputEl.value = "";
}

function deleteTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  initializeApp();
}

function initializeApp() {
  transactionListEl.innerHTML = "";

  transactions.forEach(addTransactionToDOM);
  updateSummary();
}

initializeApp();
formEl.addEventListener("submit", handleFormSubmit);
