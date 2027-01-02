const API_BASE_URL = "http://localhost:3001";
let editingUserId = null;

async function formvalidate(event) {
    event.preventDefault();

    const password = document.getElementById("password").value;
    const formData = {
        firstname: document.getElementById("firstname").value.trim(),
        lastname: document.getElementById("lastname").value.trim(),
        email: document.getElementById("email").value.trim(),
        password
    };

    try {
        const url = editingUserId
            ? `${API_BASE_URL}/users/${editingUserId}`
            : `${API_BASE_URL}/register`;
        const method = editingUserId ? "PUT" : "POST";

        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();
        if (!response.ok) {
            alert(data.message || `Request failed (${response.status})`);
            return false;
        }

        alert(data.message);
        resetForm();
        await loadUsers();
        return true;
    } catch (error) {
        alert("Unable to contact the server. Please try again.");
        return false;
    }
}

async function loadUsers() {
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        const users = await response.json();

        if (!response.ok) {
            throw new Error(users.message || "Unable to fetch users");
        }

        const tableBody = document.getElementById("users-table-body");
        tableBody.replaceChildren();

        users.forEach((user) => {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = user.id;

            const firstNameCell = document.createElement("td");
            firstNameCell.textContent = user.firstname;

            const lastNameCell = document.createElement("td");
            lastNameCell.textContent = user.lastname;

            const emailCell = document.createElement("td");
            emailCell.textContent = user.email;

            const actionsCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editUser(user));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteUser(user.id));

            actionsCell.append(editButton, " ", deleteButton);
            row.append(idCell, firstNameCell, lastNameCell, emailCell, actionsCell);
            tableBody.appendChild(row);
        });
    } catch (error) {
        alert(error.message);
    }
}

function editUser(user) {
    editingUserId = user.id;

    document.getElementById("firstname").value = user.firstname;
    document.getElementById("lastname").value = user.lastname;
    document.getElementById("email").value = user.email;
    document.getElementById("password").value = "";

    document.getElementById("password").required = false;
    document.getElementById("submit-button").value = "Update User";
    document.getElementById("cancel-edit").hidden = false;
}

async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/users/${id}`, {
            method: "DELETE"
        });
        const data = await response.json();

        if (!response.ok) {
            alert(data.message || `Delete failed (${response.status})`);
            return;
        }

        alert(data.message);
        await loadUsers();
    } catch (error) {
        alert("Unable to contact the server. Please try again.");
    }
}

function resetForm() {
    editingUserId = null;
    document.forms["reg-frm"].reset();
    document.getElementById("password").required = true;
    document.getElementById("submit-button").value = "Register";
    document.getElementById("cancel-edit").hidden = true;
}

document.addEventListener("DOMContentLoaded", loadUsers);
