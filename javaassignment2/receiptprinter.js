const shop = "my stationery shop"; 
const item1 = "Pen", price1 = "15"; 
const item2 = "Notebook", price2 = "120"; 
const item3 = "Eraser",   price3 = "5"; 
const orderNo = "42";

console.log("+++++++++++SHOP RECEIPT PRINTER+++++++++")
console.log(shop.toUpperCase())
console.log("=".repeat(18))
console.log("Item".padEnd(12) + "Price".padStart(6))
console.log(item1.padEnd(12) + price1.padStart(6))
console.log(item2.padEnd(12) + price2.padStart(6))
console.log(item3.padEnd(12) + price3.padStart(6))
console.log("=".repeat(18))
console.log("Order No:",orderNo.padStart(9,"ORD-000"))
console.log("Thank you for shopping at", shop.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "));