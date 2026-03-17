const BASE_URL = "http://localhost:8000/api/users";

// DOM elements
const userList = document.getElementById("user-list");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const createButton = document.getElementById("create-button");
const updateButton = document.getElementById("update-button");
const cancelButton = document.getElementById("cancel-button");
const createTitle = document.getElementById("create-title");
const editTitle = document.getElementById("edit-title");

let editingId = null;

// ──────────────────────────────────────────
// GET — Load all users
// ──────────────────────────────────────────
async function getUsers() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      const error = await response.json();
      console.error("Error fetching users:", error);
      return;
    }

    const data = await response.json();
    // Handle both formats: plain array OR { users: [...] }
    const users = Array.isArray(data)
      ? data
      : (data.users ?? Object.values(data));
    renderUsers(users);
  } catch (error) {
    console.error("Network error:", error.message);
  }
}

// ──────────────────────────────────────────
// POST — Create a new user
// ──────────────────────────────────────────
async function createUser(user) {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Error creating user:", error.error);
      return;
    }

    const created = await response.json();
    console.log("User created:", created);
    getUsers();
  } catch (error) {
    console.error("Network error:", error.message);
  }
}

// ──────────────────────────────────────────
// PUT — Replace a user entirely
// ──────────────────────────────────────────
async function updateUser(id, user) {
  try {
    const response = await fetch(`${BASE_URL}?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Error updating user:", error.error);
      return;
    }

    const updated = await response.json();
    console.log("User updated:", updated);
    getUsers();
  } catch (error) {
    console.error("Network error:", error.message);
  }
}

// ──────────────────────────────────────────
// DELETE — Remove a user
// ──────────────────────────────────────────
async function deleteUser(id) {
  try {
    const response = await fetch(`${BASE_URL}?id=${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Error deleting user:", error.error);
      return;
    }

    const result = await response.json();
    console.log("User deleted:", result);
    getUsers();
  } catch (error) {
    console.error("Network error:", error.message);
  }
}

// ──────────────────────────────────────────
// Render users into the table
// ──────────────────────────────────────────
function renderUsers(users) {
  userList.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.classList.add("user-row");
    row.innerHTML = `
      <td><p class="user-name">${user.name}</p></td>
      <td><span>Age:</span> ${user.age}</td>
      <td><span>Email:</span> ${user.email}</td>
      <td class="actions">
        <button onclick="startEdit(${user.id}, '${user.name}', ${user.age}, '${user.email}')">Edit</button>
        <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;
    userList.appendChild(row);
  });
}

// ──────────────────────────────────────────
// UI — Populate form for editing
// ──────────────────────────────────────────
function startEdit(id, name, age, email) {
  nameInput.value = name;
  ageInput.value = age;
  emailInput.value = email;

  editingId = id;

  cancelButton.style.display = "inline-block";
  createTitle.style.display = "none";
  editTitle.style.display = "block";
  updateButton.style.display = "none";
  updateButton.style.display = "inline-block";
  createButton.style.display = "none";
}

// ──────────────────────────────────────────
// UI — Reset form to create mode
// ──────────────────────────────────────────
function resetForm() {
  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
  editingId = null;
  cancelButton.style.display = "none";
  createTitle.style.display = "block";
  editTitle.style.display = "none";
  updateButton.style.display = "none";
  createButton.style.display = "inline-block";
}

// ──────────────────────────────────────────
// Event Listeners
// ──────────────────────────────────────────
createButton.addEventListener("click", (e) => {
  e.preventDefault();
  const user = {
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
    email: emailInput.value.trim(),
  };
  createUser(user);
  resetForm();
});

updateButton.addEventListener("click", (e) => {
  e.preventDefault();
  const user = {
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
    email: emailInput.value.trim(),
  };
  updateUser(editingId, user);
  resetForm();
});

cancelButton.addEventListener("click", (e) => {
  e.preventDefault();
  resetForm();
});

// ──────────────────────────────────────────
// Init
// ──────────────────────────────────────────
cancelButton.style.display = "none";
editTitle.style.display = "none";
updateButton.style.display = "none";
getUsers();
