let students = [
{ id:1, name:"Bubble", marks:75 },
{ id:2, name:"Rohit", marks:55 },
{ id:3, name:"Gaurav", marks:80 },
{ id:4, name:"Chhavi", marks:65 },
{ id:5, name:"Karan", marks:45 }
];

console.log(students.find(s => s.id == 3));

console.log(students.map(s => s.name));

console.log(students.filter(s => s.marks >= 60));

students.forEach(s => console.log(s.name, s.marks));

let total = students.reduce((sum,s) => sum+s.marks, 0);
console.log("Total:", total);

console.log("Average:", total/students.length);