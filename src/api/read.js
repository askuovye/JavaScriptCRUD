const BASE_URL = "http://localhost:8000/api/users";

export async function getUsers(onEdit, onDelete) {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      const error = await response.json();
      console.error("Error fetching users:", error);
      return;
    }

    const data = await response.json();
    const users = Array.isArray(data)
      ? data
      : (data.users ?? Object.values(data));
    if (typeof onEdit === "function" && typeof onDelete === "function") {
      onEdit(users); // should not be needed, kept for compatibility
    }
    return users;
  } catch (error) {
    console.error("Network error:", error.message);
  }
}
