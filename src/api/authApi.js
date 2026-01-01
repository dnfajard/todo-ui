import api from "./axios/axiosConfig";


export async function loginUser(email, password) {
  try {
    if (!email || !password) {
      return null;
    }
    // Use base axios for login (no token needed)
    const res = await api.post('/auth/login', { email, password });
    const token = res.data.token;
    
    if (!token) {
      throw new Error("No token received from server");
    }
    
    localStorage.setItem("token", token);
    return token;
  } catch (error) {
    console.error("Login failed:", error);
    throw new Error(error.response?.data?.message || "Login failed");
  }
}

export async function register(email, name, password) {
  try {
    const res = await api.post('/auth/register', { email, name, password });
    return res;
  } catch (error) {
    console.error("Registration failed:", error);
    throw new Error(error.response?.data?.message || "Registration failed");
  }
}

export function logout() {
  try {
    localStorage.removeItem("token");
  } catch (error) {
    console.error("Logout error:", error);
  }
}

