
const usersTableBody = document.getElementById("usersTableBody");
const filterFieldSelect = document.getElementById("filterField");
const filterInput = document.getElementById("filterInput");

let allUsers = [];


async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Errore nel caricamento dell'API");

        const users = await response.json();
        allUsers = users;

        renderUsers(allUsers);
    } catch (error) {
        console.error("Errore:", error);
        usersTableBody.innerHTML = `
        <tr>
        <td colspan="4" class="text-danger text-center py-3">
            Errore nel caricamento dei dati.
        </td>
        </tr>
    `;
    }
}


function renderUsers(users) {
    usersTableBody.innerHTML = "";

    if (users.length === 0) {
        usersTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center py-3 text-muted">
          Nessun utente trovato.
        </td>
      </tr>
    `;
        return;
    }

    users.forEach((user) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
      <td data-label="Name">${user.name}</td>
      <td data-label="Username">${user.username}</td>
      <td data-label="Email">${user.email}</td>
      <td data-label="City">${user.address.city}</td>
    `;

        usersTableBody.appendChild(tr);
    });
}


function applyFilter() {
    const fieldToCheck = filterFieldSelect.value;
    const searchText = filterInput.value.toLowerCase().trim();

    
    if (searchText === "") {
        renderUsers(allUsers);
        return;
    }


    const filtered = allUsers.filter((user) => {
        const valueToCheck = user[fieldToCheck]?.toLowerCase() || "";
        return valueToCheck.includes(searchText);
    });

    renderUsers(filtered);
}

filterInput.addEventListener("input", applyFilter);

filterFieldSelect.addEventListener("change", applyFilter);

fetchUsers();

