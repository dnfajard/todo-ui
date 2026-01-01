import api from "./axios/axiosConfig";


// Todo API functions with error handling
export async function getTodos() {
  try {
    const res = await api.get("/todos");
    return res.data.todos;
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch todos");
  }
}

export async function addTodo(text) {
  try {
    if (!text || text.trim().length === 0) {
      throw new Error("Todo text cannot be empty");
    }

    const res = await api.post("/todos", { text });
    return res.data.todo;
  } catch (error) {
    console.error("Failed to add todo:", error);
    throw new Error(error.response?.data?.message || "Failed to add todo");
  }
}

export async function editTodo(id,text) {
  try {
    if (!id) {
      throw new Error("Todo ID is required");
    }
    if (!text || text.trim().length === 0) {
      throw new Error("Todo text cannot be empty");
    }
    
    const res = await api.put(`/todos/${id}`, { text });
    return res.data.todo;
  } catch (error) {
    console.error("Failed to edit todo:", error);
    throw new Error(error.response?.data?.message || "Failed to edit todo");
  }
}

export async function deleteTodo(id) {
  try {
    if (!id) {
      throw new Error("Todo ID is required");
    }

      const res = await api.delete(`/todos/${id}`);
      return res.data.success;
  } catch (error) {
    console.error("Failed to delete todo:", error);
    throw new Error(error.response?.data?.message || "Failed to delete todo");
  }
}