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

export {getSprintIssues, getSprints, createSprint, deleteSprint}