import { apiClient } from './client'

 const getSprints = async () => {
  const res = await apiClient('/sprint')
  return res
}
const getSprintIssues = async (sprintId: string) => {
  const res = await apiClient(`/sprint/${sprintId}/issues`)
  return res
}

const createSprint = async (data: {
  name: string
  startDate: string
  enddate: string
  project: string
}) => {
  const res = await apiClient('/sprint', {
    method: 'POST',
    body: JSON.stringify(data),
  })

  return res
}

const deleteSprint = async (id: string) => {
     const res = await apiClient(`/sprint/${id}`, {
        method: 'DELETE'
     })
return res




}
const updateSprint = async (id: string, name: string) => {
  const res = await apiClient(`/sprint/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ name }),
  })

  return res
}

export {getSprintIssues, getSprints, createSprint, deleteSprint , updateSprint}