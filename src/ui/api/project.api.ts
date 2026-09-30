import { apiClient } from './client'

const getProjects = async () => {
  const res = await apiClient('/project')

  return res.resp
}

const createProject = async (data: {
  Tittle: string
  subtittle: string
}) => {
  return await apiClient('/project', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export { createProject, getProjects }