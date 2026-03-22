const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

function validateClientSide(email, password) {
  if (!email || !password) {
    return "Email and password cannot be empty.";
  }

  if (!email.includes("@")) {
    return 'Email must contain "@".';
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }

  return "";
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const validationError = validateClientSide(email, password);

  if (validationError) {
    showMessage(validationError, "error");
    return;
  }

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Login failed.", "error");
      return;
    }

    showMessage(data.message, "success");
    loginForm.reset();
  } catch (error) {
    showMessage("Unable to connect to the server.", "error");
  }
});