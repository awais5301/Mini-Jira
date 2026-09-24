import { apiClient } from "./client";

const getUsers = async () => {
  return await apiClient("/users");
};

const deleteuser = async (id: string) => {
  console.log(id);
  return apiClient(`/users/${id}`, {
    method: "DELETE",
  });
};

const updateRole = async (id: string) => {
  return apiClient(`/users/${id}`, {
    method: "PUT",
  });
};

export { getUsers, deleteuser, updateRole };
