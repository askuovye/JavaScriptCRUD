import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js";

const BASE_URL = "http://localhost:8000/api/users";

export async function deleteUser(id) {
  try {
    const response = await axios.delete(`${BASE_URL}?id=${id}`);
    return response.data;
  } catch (error) {
    console.error(
      "Error deleting user:",
      error.response?.data || error.message,
    );
    return null;
  }
}
