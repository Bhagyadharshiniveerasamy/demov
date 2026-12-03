
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

function addTransaction() {
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    const transaction = {
        id: Date.now() + Math.random(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    updateDisplay();
}

function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateDisplay();
}

function updateDisplay() {
    let income = 0;
    let expense = 0;

    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");
        const details = document.createElement("span");
        const deleteBtn = document.createElement("button");

        details.textContent =
            transaction.description + " - ₹" + transaction.amount;

        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTransaction(transaction.id);

        li.appendChild(details);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    document.getElementById("income").textContent = "₹" + income.toFixed(2);
    document.getElementById("expense").textContent = "₹" + expense.toFixed(2);
    document.getElementById("balance").textContent =
        "₹" + (income - expense).toFixed(2);
}

updateDisplay();
