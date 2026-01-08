document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Dummy credentials (for learning)
    const correctUsername = "admin";
    const correctPassword = "1234";

    if (username === correctUsername && password === correctPassword) {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid username or password";
    }
});
