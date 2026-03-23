import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js";

const BASE_URL = "http://localhost:8000/api/users";

export async function getUsers() {
  try {
    const response = await axios.get(BASE_URL);
    const data = response.data;
    const users = Array.isArray(data)
      ? data
      : (data.users ?? Object.values(data));
    return users;
  } catch (error) {
    console.error(
      "Error fetching users:",
      error.response?.data || error.message,
    );
  }
}
