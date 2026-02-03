console.log("Hello World...");

async function addClient(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const hourly_rate = document.getElementById("hourly_rate").value;

  if (!name || !email || !hourly_rate) {
    alert("All fields are required");
    return;
  }

  try {
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, hourly_rate }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Failed to add new client" || data.error);
    }

    alert("Client added successfully");
    window.location.reload();
  } catch (error) {
    console.error("failed to add new client", error);
  }
}

// async function getClients() {

//     const res = await fetch("/api/clients");
//     const clients = await res.json();
//     console.log("clients are", clients)

//     const container = document.getElementById("client");
//     container.innerHTML = " "

//     clients.forEach(client => {
//         const div = document.createElement("div")
//         const para = document.createElement("p")
//         para.textContent = client.name;
//         para.textContent = client.email;
//         para.textContent = client.hourly_rate;
//         div.appendChild(para)
//         // div.appendChild(container)
//     });
// }

// getClients()

async function updateClient(btn) {
  const id = btn.dataset.id;

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const hourly_rate = document.getElementById("hourly_rate").value;

  const newName = prompt("Enter name: ", name);
  const newEmail = prompt("Enter email: ", email);
  const newHourly_rate = prompt("Enter hourly_rate: ", hourly_rate);

  if (!newName || !newEmail || !newHourly_rate) {
    alert("All fields are requried");
    return;
  }

  const res = await fetch(`/api/clients/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ newName, newEmail, newHourly_rate }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error("Failed to update");
  }

  alert("Updated successfully");
  window.location.reload();
}

async function removeClient(btn) {
  const id = btn.dataset.id;

  const res = await fetch(`/api/clients/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error("Failed to update");
  }

  alert("deleted successfully");
  window.location.reload();
}
