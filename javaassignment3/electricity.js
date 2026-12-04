const unitsList = [80, 150, 260, 100, 200];
const fixedcharge = 50;
let Totalbill = 0;
let bills = [];

const calculateBill = (unitsList) => {
    for (let i = 0; i < unitsList.length; i++) {
        let bill = 0;
        if (unitsList[i] > 200) {
            bill = 300 + (unitsList[i] - 200) * 5;
        }
        else if (unitsList[i] > 100) {
            bill = (unitsList[i] - 100) * 3;
        }
        bill += fixedcharge;
        bills.push(bill);
        Totalbill += bill;
        console.log("Units:", unitsList[i]);
        console.log("Bill:", bill);
    }
};
calculateBill(unitsList);
console.log("Total Collection:", Totalbill);

let i = 0;
let count = 0;
while (i < bills.length) {
    if (bills[i] > 300) {
        count++;
    }
    i++;
}
console.log("Customers above Rs. 300:", count);

let newUnits;
do {
    newUnits = Number(prompt("Enter your units:"));
} while (!Number.isFinite(newUnits) || newUnits < 0);
let previousBillsLength = bills.length;
unitsList.push(newUnits);
calculateBill([newUnits]);
console.log("New customer bill:", bills[previousBillsLength]);
console.log("Updated Total Collection:", Totalbill);
