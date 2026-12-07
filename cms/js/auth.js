const users = [
    {
        username: "technician",
        password: "lab123",
        role: "labtechnician"
    },
    {
        username: "doctor",
        password: "doc123",
        role: "doctor"
    },
    {
        username: "reception",
        password: "rec123",
        role: "receptionist"
    },
    {
        username: "pharmacist",
        password: "phar123",
        role: "pharmacist"
    }
];

const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit",function(event) {

    event.preventDefault();
    const username = document.getElementById("username").value.trim()
    const password = document.getElementById("password").value;

    const user = users.find(function (user) {
        return user.username === username && user.password === password;
});

if (user) {
    sessionStorage.setItem("username",user.username);
    sessionStorage.setItem("role",user.role);

    if(user.role=="doctor") {
        window.location.href="doctor.html"
    } else if(user.role=="receptionist") {
        window.location.href="receptionist.html"
    } else if(user.role=="pharmacist") {
        window.location.href="pharmacist.html"
    }else if(user.role=="labtechnician") {
        window.location.href="labtechnician.html"
    }
}
    else {
        alert("Invalid username or password!")
    }
});