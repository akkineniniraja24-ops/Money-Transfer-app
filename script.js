let balance = 5000;

function login()
{
    let email =
        document.getElementById("email").value;

    let password =
        document.getElementById("password").value;

    if(email !== "" && password !== "")
    {
        document.getElementById("loginMsg").innerHTML =
            "Login Successful";
    }
    else
    {
        document.getElementById("loginMsg").innerHTML =
            "Enter Email and Password";
    }
}

function checkBalance()
{
    document.getElementById("balance").innerHTML =
        "₹" + balance;
}

function transferMoney()
{
    let receiver =
        document.getElementById("receiver").value;

    let amount =
        parseInt(document.getElementById("amount").value);

    if(receiver === "")
    {
        document.getElementById("transferMsg").innerHTML =
            "Enter Receiver Account";
        return;
    }

    if(amount <= 0 || isNaN(amount))
    {
        document.getElementById("transferMsg").innerHTML =
            "Invalid Amount";
        return;
    }

    if(amount > balance)
    {
        document.getElementById("transferMsg").innerHTML =
            "Insufficient Balance";
        return;
    }

    balance = balance - amount;

    document.getElementById("balance").innerHTML =
        "₹" + balance;

    document.getElementById("transferMsg").innerHTML =
        "₹" + amount +
        " transferred to " +
        receiver;

    let li = document.createElement("li");

    li.innerHTML =
        "Transferred ₹" +
        amount +
        " to " +
        receiver;

    document.getElementById("history")
            .appendChild(li);

    document.getElementById("receiver").value = "";
    document.getElementById("amount").value = "";
}