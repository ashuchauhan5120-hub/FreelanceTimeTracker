console.log("Hello World...");

async function registerUser(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  username = username.toLowerCase().trim();
  email = email.toLowerCase().trim();
  password = password.toLowerCase().trim();

  const button = e.target;
  button.disabled = true;
  button.textContent = "Signing...";

  try {
    const res = await fetch("/api/v1/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Registration Failed" || data.error);
    }

    window.location.href = "/login";
  } catch (error) {
    console.error("registration error: ", error);
    alert("Registration Failed. Please try again");
  } finally {
    button.disabled = false;
    button.textContent = "Sign up";
  }
}
