import { apiClient } from './client'
import type { Project } from '../types/common'

const getProjects = async () => {
  const res = await apiClient('/project')

  return res.resp
}

const createProject = async (data: {
  Tittle: string
  subtittle: string
}): Promise<{ message: string; proj: Project }> => {
  return apiClient('/project', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
const deleteProject = async (id: string) => {
  return apiClient(`/project/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
export { createProject, getProjects , deleteProject}