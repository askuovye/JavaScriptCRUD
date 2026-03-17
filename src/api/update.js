const BASE_URL = "http://localhost:8000/api/users";

export async function updateUser(id, user) {
  try {
    const response = await fetch(`${BASE_URL}?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Error updating user:", error.error || error);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Network error:", error.message);
    return null;
  }
}
