
const loginForm = document.getElementById("adminLoginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log("Sending login request to n8n...");

    const response = await fetch("https://n8n.ngumtechai.com/webhook/admin-login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: email,
        password: password
    })
});

const text = await response.text();
console.log("Raw n8n response:", text);

const data = JSON.parse(text);

if (data.success === true) {
    sessionStorage.setItem("adminAuthenticated", "true");
    sessionStorage.setItem("userRole", data.user.role);
    sessionStorage.setItem("sessionToken", data.sessionToken);
    const role = String(data.user.role).toLowerCase();

if (role === "admin") {
    window.location.href = "dashboard.html";
} else if (role === "staff") {
    window.location.href = "appointments.html";
} else {
    sessionStorage.removeItem("adminAuthenticated");
    sessionStorage.removeItem("userRole");
    sessionStorage.removeItem("sessionToken");
    alert("Unauthorized user role.");
}
} else {
    alert(data.message || "Invalid email or password.");
}
console.log("HTTP status:", response.status);
});