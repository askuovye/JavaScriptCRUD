import { getUsers } from "./api/read.js";
import { createUser } from "./api/create.js";
import { updateUser } from "./api/update.js";
import { deleteUser } from "./api/delete.js";
import { renderUsers, showEditForm, resetForm } from "./dom/render.js";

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

const context = {
  userList,
  nameInput,
  ageInput,
  emailInput,
  createButton,
  updateButton,
  cancelButton,
  createTitle,
  editTitle,
};

async function refreshUsers() {
  const users = await getUsers();
  if (!users) return;
  renderUsers(users, handleEdit, handleDelete);
}

function handleEdit(user) {
  editingId = user.id;
  showEditForm(user, context);
}

async function handleDelete(id) {
  await deleteUser(id);
  refreshUsers();
}

createButton.addEventListener("click", async (e) => {
  e.preventDefault();

  const user = {
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
    email: emailInput.value.trim(),
  };

  const created = await createUser(user);
  if (created) {
    await refreshUsers();
    resetForm(context);
  }
});

updateButton.addEventListener("click", async (e) => {
  e.preventDefault();

  if (editingId === null) return;

  const user = {
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
    email: emailInput.value.trim(),
  };

  const updated = await updateUser(editingId, user);
  if (updated) {
    await refreshUsers();
    editingId = null;
    resetForm(context);
  }
});

cancelButton.addEventListener("click", (e) => {
  e.preventDefault();
  editingId = null;
  resetForm(context);
});

// Inicialização
cancelButton.style.display = "none";
editTitle.style.display = "none";
updateButton.style.display = "none";
refreshUsers();
