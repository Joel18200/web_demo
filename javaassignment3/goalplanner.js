const goal = 15000; 
const startBalance = 1000; 

let monthly;
do{
    monthly = Number(prompt("Enter your monthly saving amount:"));
}while(isNaN(monthly) || monthly <= 0)

let balance = startBalance;
let months = 0;

while (balance < goal) {
    months++;
    balance += monthly;
    console.log(`Month ${months}: ${balance}`);
}

console.log("Months taken:", months);

function monthsToReach(goal, monthly, start) {

    let balance = start;
    let months = 0;

    while (balance < goal) {
        balance += monthly;
        months++;
    }
    return months;
}

function planType(months) {

    if (months <= 4) {
        return "Fast plan";
    }
    else if (months <= 8) {
        return "Balanced plan";
    }
    else {
        return "Slow plan";
    }
}

let savingsOptions = [1000, 2000, 3000, 4000, 5000];

for (let i = 0; i < savingsOptions.length; i++) {

    let amount = savingsOptions[i];
    let requiredMonths = monthsToReach(goal, amount, startBalance);
    let plan = planType(requiredMonths);
    console.log(
        `Monthly Saving: ${amount} | Months: ${requiredMonths} | Plan: ${plan}`
    );
}