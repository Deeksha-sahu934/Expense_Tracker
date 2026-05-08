const form = document.getElementById("transaction-form");

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");

let transactions =
  JSON.parse(localStorage.getItem("transactions")) || [];


// Show Transactions
function showTransactions(){

  transactionList.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((transaction, index) => {

    const li = document.createElement("li");

    li.classList.add(
      transaction.type === "income"
      ? "income-item"
      : "expense-item"
    );

    li.innerHTML = `
      <div>
        <strong>${transaction.text}</strong><br>
        ₹ ${transaction.amount}
      </div>

      <div class="actions">

        <button 
          class="edit-btn"
          onclick="editTransaction(${index})"
        >
          Edit
        </button>

        <button 
          class="delete-btn"
          onclick="deleteTransaction(${index})"
        >
          Delete
        </button>

      </div>
    `;

    transactionList.appendChild(li);

    if(transaction.type === "income"){
      totalIncome += Number(transaction.amount);
    }
    else{
      totalExpense += Number(transaction.amount);
    }

  });

  income.innerText = totalIncome;
  expense.innerText = totalExpense;

  balance.innerText = totalIncome - totalExpense;

  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}


// Add Transaction
form.addEventListener("submit", function(e){

  e.preventDefault();

  const transaction = {
    text: text.value,
    amount: amount.value,
    type: type.value
  };

  transactions.push(transaction);

  showTransactions();

  text.value = "";
  amount.value = "";

});


// Delete Transaction
function deleteTransaction(index){

  transactions.splice(index, 1);

  showTransactions();

}


// Edit Transaction
function editTransaction(index){

  const transaction = transactions[index];

  text.value = transaction.text;
  amount.value = transaction.amount;
  type.value = transaction.type;

  transactions.splice(index, 1);

  showTransactions();

}


// Initial Load
showTransactions();