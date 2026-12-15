
// Display welcome message
function showWelcome() {
    document.getElementById("welcome").innerHTML =
        "Welcome to Home Page!";
}

// Logout function
function logout() {
    alert("You have logged out successfully!");
    window.location.href = "login.html";
}

// Display current date and time
function showDateTime() {
    let date = new Date();
    document.getElementById("datetime").innerHTML =
        date.toLocaleString();
}

showWelcome();
showDateTime();
