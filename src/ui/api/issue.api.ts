import { apiClient } from "./client";

const getIssues = async () => {
  return apiClient('/issues')
}
const getIssueById = async (id: string) => {
  return apiClient(`/issues/${id}`)
}
const updateIssue = async (
  id: string,
  data: {
    title: string
    description: string
    status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
    type: 'Task' | 'Story' | 'Bug'
    storyPoints: number
    priority: 'Low' | 'Medium' | 'High'
    assignee: string
    epic: string
  }
) => {
  return apiClient(`/issues/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}
 const searchIssue = async (search: string) => {
  const res = await apiClient(
    `/issues/search?q=${encodeURIComponent(search)}`
  )

  return res
}
const updateIssueStatus = async (
  id: string,
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
) => {
  return apiClient(`/issues/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  })
}

const createIssue = async (data: {
  title: string
  description: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  type: 'Task' | 'Story' | 'Bug'
  storyPoints: number
  priority: 'Low' | 'Medium' | 'High'
  assignee: string
  epic: string
}) => {
  return apiClient('/issues', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

const deleteIssue = async (id: string) => {
  return apiClient(`/issues/${id}`, {
    method: 'DELETE'
  })
}
const signup = async (data: {Username: string, Email: string, Password: string}) => {
const res = await apiClient('/auth/signup', {
    method: 'POST',

    body: JSON.stringify(data),
  })
  console.log(res)

}


interface signindata {
  Password: string,
  Email: string,
}

const signin = async (data: signindata) => {
  return apiClient('/auth/signin', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}
export {
  signin,
  signup,
  getIssues,
  updateIssue,
  updateIssueStatus,
  createIssue,
  deleteIssue,
  getIssueById,
  searchIssue
}