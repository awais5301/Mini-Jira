import { apiClient } from "./client";

const getUsers = async ( ) => {
    return await apiClient('/users');
}

const deleteuser = async (id: string) => {
    console.log(id)
  return apiClient(`/users/${id}`, {
    method: 'DELETE'
  })
}


export {getUsers, deleteuser}