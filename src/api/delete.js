const BASE_URL = "http://localhost:8000/api/users";

export async function deleteUser(id) {
  try {
    const response = await fetch(`${BASE_URL}?id=${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Error deleting user:", error.error || error);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Network error:", error.message);
    return null;
  }
}
