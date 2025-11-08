const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total");

// for local storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// function to update the list and total
function renderExpenses(){
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((expense, index) => {
        total = total + expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `${expense.description} - ${expense.amount}
        <button class= "delete" onclick= "deleteExpense(${index})">X</button>`;
        expenseList.appendChild(li);
    });

    totalAmount.textContent = total;
    localStorage.setItem("expenses", JSON.stringify(expenses));    
}

// Add expenses
form.addEventListener("submit", (e)=> {
    e.preventDefault();

    const description = descriptionInput.value;
    const amount = parseFloat(amountInput.value);

    if(amount <= 0 || isNaN(amount)){
        alert("Please Enter a Valid Amount !");
        return;
    }

    expenses.push({description, amount});
    descriptionInput.value = "";
    amountInput.value = "";
    renderExpenses();
});

// delete expenses
function deleteExpense(index){
    expenses.splice(index, 1);
    renderExpenses();
}

renderExpenses();