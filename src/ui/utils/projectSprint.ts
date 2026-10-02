import { getId } from './ids'
import type { Issue, Project, Sprint } from '../types/common'

export type { Issue, Project, Sprint } from '../types/common'
export { getId } from './ids'

export const sortSprintsByDate = (
  sprints: Sprint[] = [],
  order: 'ascending' | 'descending' = 'ascending',
): Sprint[] =>
  [...sprints].sort((first, second) => {
    const firstDate = first.startDate
      ? new Date(first.startDate).getTime()
      : order === 'ascending'
        ? Infinity
        : 0
    const secondDate = second.startDate
      ? new Date(second.startDate).getTime()
      : order === 'ascending'
        ? Infinity
        : 0
    return order === 'ascending'
      ? firstDate - secondDate
      : secondDate - firstDate
  })

export const getSelectedProject = (
  projects: Project[],
  selectedProject: string,
): Project | undefined => {
  if (!selectedProject || selectedProject === 'all') return undefined
  return projects.find((project) => String(project._id) === selectedProject)
}

export const getProjectSprints = (
  sprints: Sprint[] = [],
  selectedProject = 'all',
  newestFirst = false,
): Sprint[] => {
  if (!Array.isArray(sprints)) return []
  if (!selectedProject || selectedProject === 'all') return sprints

  const projectSprints = sprints.filter(
    (sprint) => getId(sprint.project) === String(selectedProject),
  )

  return newestFirst
    ? sortSprintsByDate(projectSprints, 'descending')
    : projectSprints
}

export const getSelectedSprint = (
  sprints: Sprint[],
  selectedSprint: string,
): Sprint | undefined => {
  if (!selectedSprint || selectedSprint === 'all') return undefined
  return sprints.find((sprint) => String(sprint._id) === selectedSprint)
}

export const filterIssuesByProject = (
  issues: Issue[] = [],
  selectedProject = 'all',
): Issue[] => {
  if (!Array.isArray(issues)) return []
  if (!selectedProject || selectedProject === 'all') return issues

  return issues.filter((issue) => {
    const sprintProject =
      typeof issue.sprint === 'object' && issue.sprint
        ? issue.sprint.project
        : undefined
    const projectId = getId(issue.project) || getId(sprintProject)
    return projectId !== '' && projectId === String(selectedProject)
  })
}

export const filterIssuesBySprint = (
  issues: Issue[] = [],
  selectedSprint = 'all',
): Issue[] => {
  if (!Array.isArray(issues)) return []
  if (!selectedSprint || selectedSprint === 'all') return issues
  return issues.filter((issue) => getId(issue.sprint) === String(selectedSprint))
}

export const filterIssuesByProjectAndSprint = (
  issues: Issue[] = [],
  selectedProject = 'all',
  selectedSprint = 'all',
): Issue[] =>
  filterIssuesBySprint(
    filterIssuesByProject(issues, selectedProject),
    selectedSprint,
  )

export const formatDate = (date?: string | null): string => {
  if (!date) return '-'
  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return '-'
  return parsedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const getIssuesBySprint = (
  issues: Issue[] = [],
  sprints: Sprint[] = [],
  selectedSprint = 'all',
) => {
  const visibleSprints =
    !selectedSprint || selectedSprint === 'all'
      ? sprints
      : sprints.filter((sprint) => String(sprint._id) === selectedSprint)

  return visibleSprints.map((sprint) => ({
    sprint: sprint.name,
    count: issues.filter(
      (issue) => getId(issue.sprint) === String(sprint._id),
    ).length,
  }))
}