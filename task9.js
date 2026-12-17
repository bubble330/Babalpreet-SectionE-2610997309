function grade() {
    let name = document.getElementById("name").value;
    let marks = Number(document.getElementById("marks").value);
    let g;

    if (name == "" || document.getElementById("marks").value == "")
        g = "Please enter all details";
    else if (marks < 0 || marks > 100)
        g = "Invalid Marks";
    else if (marks >= 90)
        g = "A+";
    else if (marks >= 80)
        g = "A";
    else if (marks >= 70)
        g = "B";
    else if (marks >= 60)
        g = "C";
    else if (marks >= 40)
        g = "D";
    else
        g = "Fail";

    document.getElementById("result").innerHTML =
    "Name: " + name + "<br>Marks: " + marks + "<br>Grade: " + g;
}