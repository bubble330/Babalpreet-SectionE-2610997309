alert("Welcome to Student Dashboard!");

function calculate() {

let name = document.getElementById("name").value;
let a = Number(document.getElementById("m1").value);
let b = Number(document.getElementById("m2").value);
let c = Number(document.getElementById("m3").value);

if(name == "" || document.getElementById("id").value == "" ||
document.getElementById("m1").value == "" ||
document.getElementById("m2").value == "" ||
document.getElementById("m3").value == "") {
alert("Please fill all details");
return;
}

if(a<0 || a>100 || b<0 || b>100 || c<0 || c>100) {
alert("Enter marks between 0 and 100");
return;
}

let total = a+b+c;
let avg = total/3;
let grade;

if(avg>=90)
grade = "A+";
else if(avg>=80)
grade = "A";
else if(avg>=70)
grade = "B";
else if(avg>=60)
grade = "C";
else if(avg>=40)
grade = "D";
else
grade = "Fail";

let status = "Not Eligible";

if(a>=40 && b>=40 && c>=40)
status = "Eligible";

if(confirm("Calculate result?")) {
document.getElementById("result").innerHTML =
"Name: "+name+
"<br>Total Marks: "+total+
"<br>Average: "+avg+
"<br>Grade: "+grade+
"<br>Semester: "+status;
}
}