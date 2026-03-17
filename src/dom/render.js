export function renderUsers(users, onEdit, onDelete) {
  const userList = document.getElementById("user-list");
  userList.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.classList.add("user-row");

    const nameCell = document.createElement("td");
    nameCell.innerHTML = `<p class="user-name">${user.name}</p>`;

    const ageCell = document.createElement("td");
    ageCell.innerHTML = `<span>Age:</span> ${user.age}`;

    const emailCell = document.createElement("td");
    emailCell.innerHTML = `<span>Email:</span> ${user.email}`;

    const actionsCell = document.createElement("td");
    actionsCell.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit?.(user));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => onDelete?.(user.id));

    actionsCell.appendChild(editBtn);
    actionsCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(ageCell);
    row.appendChild(emailCell);
    row.appendChild(actionsCell);
    userList.appendChild(row);
  });
}

export function showEditForm(user, context) {
  const {
    nameInput,
    ageInput,
    emailInput,
    cancelButton,
    createTitle,
    editTitle,
    createButton,
    updateButton,
  } = context;

  nameInput.value = user.name;
  ageInput.value = user.age;
  emailInput.value = user.email;

  cancelButton.style.display = "inline-block";
  createTitle.style.display = "none";
  editTitle.style.display = "block";
  updateButton.style.display = "inline-block";
  createButton.style.display = "none";
}

export function resetForm(context) {
  const {
    nameInput,
    ageInput,
    emailInput,
    cancelButton,
    createTitle,
    editTitle,
    createButton,
    updateButton,
  } = context;

  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";

  cancelButton.style.display = "none";
  createTitle.style.display = "block";
  editTitle.style.display = "none";
  updateButton.style.display = "none";
  createButton.style.display = "inline-block";
}
