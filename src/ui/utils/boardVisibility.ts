import type { Issue, Project, Sprint } from '../types/common'
import { getId } from './ids'
import { getProjectSprints } from './projectSprint'

const getIssueProjectId = (issue: Issue) => {
  const sprint = typeof issue.sprint === 'object' ? issue.sprint : null
  return getId(sprint?.project ?? issue.project)
}

export const getVisibleProjects = (
  projects: Project[],
  issues: Issue[],
  role?: string,
) => {
  if (role === 'admin') return projects

  const issueProjectIds = new Set(
    issues.map(getIssueProjectId).filter(Boolean),
  )
  return projects.filter((project) => issueProjectIds.has(getId(project)))
}

export const getVisibleProjectSprints = (
  sprints: Sprint[],
  issues: Issue[],
  selectedProject: string,
  role?: string,
) => {
  if (!selectedProject) return []
  const projectSprints = getProjectSprints(sprints, selectedProject)
  if (role === 'admin') return projectSprints

  const assignedSprintIds = new Set(
    issues.map((issue) => getId(issue.sprint)).filter(Boolean),
  )
  return projectSprints.filter((sprint) =>
    assignedSprintIds.has(getId(sprint)),
  )
}