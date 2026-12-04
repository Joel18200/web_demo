const itemName = "Watch"; 
const price = 500;
let quantity = 3;
const discount = 10;
const gst = 5;
const delivery = 50;
const coupon = 100;

let subtotal = price * quantity;
let discountamount = subtotal * discount/100;
let afterdiscount = subtotal - discountamount;
let gstamount = afterdiscount * gst/100;
let aftergst = afterdiscount + gstamount;
aftergst+=delivery;
aftergst-=coupon;
let freedelivery = subtotal>=1000
let even = quantity%2==0;

console.log("ItemName:",itemName)
console.log("Price:",price)
console.log("Quantity:",quantity)
console.log("Discount Percentage:",discount)
console.log("GST Percentage:",gst)
console.log("Delivery Charge:", delivery)
console.log("Coupon Value:",coupon)
console.log("Subtotal:",subtotal)
console.log("Discount Amount:",discountamount)
console.log("After Discount:",afterdiscount)
console.log("GST Amount:",gstamount)
console.log("After GST:",aftergst)
console.log("Delivery Added:",aftergst+delivery)
console.log("Coupon Added:",aftergst-coupon)
console.log("Free Delivery?",freedelivery)
console.log("Is Even:",even)
console.log("ItemName Datatype:",typeof itemName)
console.log("Subtotal Datatype:",typeof subtotal)
console.log("Free Delivery Datatype:",typeof freedelivery)

