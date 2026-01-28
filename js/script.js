window.onload = function() {
    let userName = prompt("Please enter your name:");
    if (userName) {
        document.getElementById("welcome-text").innerText = "Hi " + userName + ", Welcome";
    }
};

const form = document.getElementById("message-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const msg = document.getElementById("message-text").value;

    if (name == "" || email == "" || phone == "" || msg == "") {
        alert("All fields must be filled!");
        return false;
    }

    document.getElementById("res-name").innerText = name;
    document.getElementById("res-email").innerText = email;
    document.getElementById("res-phone").innerText = phone;
    document.getElementById("res-message").innerText = msg;

    alert("Message Sent Successfully!");
});