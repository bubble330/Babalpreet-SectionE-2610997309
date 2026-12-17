let food = [
{id:1,name:"Pizza",price:250,available:true},
{id:2,name:"Burger",price:100,available:true},
{id:3,name:"Pasta",price:180,available:true},
{id:4,name:"Dosa",price:80,available:true},
{id:5,name:"Sandwich",price:120,available:false}
];

let name = prompt("Enter name");
let qty = Number(prompt("Enter quantity"));
let member = confirm("Are you a member?");
let id = Number(prompt("Enter food ID"));

let item = food.find(f => f.id == id);

console.log(food.map(f => f.name));
console.log(food.filter(f => f.price < 200));

food.forEach(f => console.log(f.name,f.price));

let totalMenu = food.reduce((a,b) => a+b.price,0);
console.log(totalMenu);

if(item && item.available) {
let total = item.price * qty;
let discount = 0;

if(total >= 500) {
if(member) discount = total*15/100;
else discount = total*5/100;
}

alert("Name: "+name+
"\nFood: "+item.name+
"\nTotal: "+total+
"\nDiscount: "+discount+
"\nFinal Bill: "+(total-discount));
}
else {
alert("Food not available");
}