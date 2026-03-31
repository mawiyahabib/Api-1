const status = document.getElementById("status");
const cardContainer = document.getElementById("cardContainer");

async function fetchUsers() {
  try {
    status.textContent = "Loading users...";

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users data.");
    }

    const users = await response.json();

    status.textContent = "";

    users.forEach(user => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h2>${user.name}</h2>
        <p><span class="label">Username:</span> ${user.username}</p>
        <p><span class="label">Email:</span> ${user.email}</p>
        <p><span class="label">Phone:</span> ${user.phone}</p>
        <p><span class="label">Website:</span> ${user.website}</p>
        <p><span class="label">Company:</span> ${user.company.name}</p>
        <p><span class="label">City:</span> ${user.address.city}</p>
      `;

      cardContainer.appendChild(card);
    });

  } catch (error) {
    status.textContent = error.message;
    status.classList.add("error");
  }
}

fetchUsers();