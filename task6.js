
let name, amount, member;
let discount = 0, finalAmount;

let a = 100;
let b = "Shopping";
let c = true;
let d = null;
let e;
let f = {city: "Bathinda"};
let g = ["Rice", "Milk"];

name = prompt("Enter customer name:");
amount = Number(prompt("Enter purchase amount:"));

member = confirm("Are you a Premium Member?");

console.log(amount >= 2000);
console.log(member && amount >= 2000);

discount = amount >= 2000
    ? amount * (member ? 0.20 : 0.10)
    : 0;

finalAmount = amount;
finalAmount -= discount;

alert(
    "Customer: " + name +
    "\nPurchase: ₹" + amount +
    "\nMembership: " + (member ? "Premium" : "Regular") +
    "\nDiscount: ₹" + discount +
    "\nFinal Amount: ₹" + finalAmount
);
