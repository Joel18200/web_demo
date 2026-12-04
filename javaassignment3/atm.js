let balance=5000;
const correctPin=1234;

const checkPin = () => {
    let pin;
    let attempts=0;
    do {
        pin=Number(prompt("Enter your pin:"));
        attempts++;
        if (pin===correctPin) {
            alert("Welcome");
            return true;
        } else {
            alert("Incorrect PIN! Try again.");
        }
    } while(attempts<3);
    alert("Card blocked");
    return false;

}

const withdraw = () => {
    let amount = Number(prompt("Enter the amount:"));
    while (amount!==0){
    if (amount>balance) {
        alert("Insufficient balance");
    } else if (amount%100!==0) {
        alert("Enter amount in multiples of 100");
    } else {
        balance-=amount;
        alert("Amount withdrawn:"+amount);
        alert("New Balance:"+balance);
    }
    amount = Number(prompt("Enter withdrawal amount (Enter 0 to exit):"));
    }
    alert("Thank you")
    alert("Final Balance"+balance)
}

if (checkPin()) {
    withdraw();
}