var stack = [];

function register() {

    var fname = document.getElementById("fname");
    var lname = document.getElementById("lname");
    var age = document.getElementById("age");
    var email = document.getElementById("email");

    var isValid = true;

    // Remove previous error classes
    fname.classList.remove("error");
    lname.classList.remove("error");
    age.classList.remove("error");
    email.classList.remove("error");

    // Validation
    if (fname.value.trim() === "") {
        fname.classList.add("error");
        isValid = false;
    }

    if (lname.value.trim() === "") {
        lname.classList.add("error");
        isValid = false;
    }

    if (age.value.trim() === "") {
        age.classList.add("error");
        isValid = false;
    }

    if (email.value.trim() === "") {
        email.classList.add("error");
        isValid = false;
    }

    if (!isValid) {
        alert("Please fill in all required fields!");
        return;
    }

    var user = {
        firstName: fname.value,
        middleName: document.getElementById("mname").value,
        lastName: lname.value,
        age: age.value,
        email: email.value
    };

    stack.push(user);
    displayUsers();
    document.getElementById("regForm").reset();

    alert("Registration successful!");
}

function displayUsers() {
    var output = "";

    for (var i = 0; i < stack.length; i++) {
        output += "<b>User " + (i + 1) + "</b><br>" +
            "<b>First Name:</b> " + stack[i].firstName + "<br>" +
            "<b>Middle Name:</b> " + stack[i].middleName + "<br>" +
            "<b>Last Name:</b> " + stack[i].lastName + "<br>" +
            "<b>Age:</b> " + stack[i].age + "<br>" +
            "<b>Email:</b> " + stack[i].email + "<hr>";
    }

    document.getElementById("output").innerHTML = output;
}
