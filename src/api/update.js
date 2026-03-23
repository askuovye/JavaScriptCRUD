import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js";

const BASE_URL = "http://localhost:8000/api/users";

export async function updateUser(id, user) {
  try {
    const response = await axios.put(`${BASE_URL}?id=${id}`, user);
    return response.data;
  } catch (error) {
    console.error(
      "Error updating user:",
      error.response?.data || error.message,
    );
    return null;
  }
}
