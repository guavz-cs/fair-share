const dashboard = document.getElementById("dashboard");
const createBill = document.getElementById("createBill");

const btnNewBill = document.getElementById("newBillBtn");
const btnCancel = document.getElementById("cancelBtn")

function showCreateBill() {
    if(!createBill.hidden)
        return;
    createBill.hidden = false;
    dashboard.hidden = true;
}

function showDashboard() {
    if(!dashboard.hidden)
        return;
    dashboard.hidden = false;
    createBill.hidden = true;
}

function handleNewBill() {
    showCreateBill();
}

function handleCancel() {
    showDashboard();
}

btnNewBill.addEventListener("click", handleNewBill);
btnCancel.addEventListener("click", handleCancel);