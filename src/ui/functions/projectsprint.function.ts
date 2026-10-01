import { getId } from '../utils/ids'
import type { Issue, Project, Sprint } from '../types/common'

export { getId } from '../utils/ids'
export type { Issue, Project, Sprint } from '../types/common'

// ======================================================
// GET ID
// ======================================================

// ======================================================
// SELECTED PROJECT
// ======================================================

export const getSelectedProject = (
  projects: Project[],
  selectedProject: string,
): Project | undefined => {
  if (!selectedProject || selectedProject === 'all') {
    return undefined
  }

  return projects.find(
    (project) =>
      String(project._id) === String(selectedProject),
  )
}

// ======================================================
// PROJECT SPRINTS
// ======================================================

export const getProjectSprints = (
  sprints: Sprint[] = [],
  selectedProject: string = 'all',
  newestFirst = false,
): Sprint[] => {
  if (!Array.isArray(sprints)) {
    return []
  }

  if (!selectedProject || selectedProject === 'all') {
    return sprints
  }

  const projectSprints = sprints.filter((sprint) => {
    const projectId = getId(sprint.project)

    return (
      projectId !== '' &&
      String(projectId) === String(selectedProject)
    )
  })

  return newestFirst
    ? [...projectSprints].sort(
        (first, second) =>
          new Date(second.startDate || 0).getTime() -
          new Date(first.startDate || 0).getTime(),
      )
    : projectSprints
}

// ======================================================
// SELECTED SPRINT
// ======================================================

export const getSelectedSprint = (
  projectSprints: Sprint[],
  selectedSprint: string,
): Sprint | undefined => {
  if (!selectedSprint || selectedSprint === 'all') {
    return undefined
  }

  return projectSprints.find(
    (sprint) =>
      String(sprint._id) === String(selectedSprint),
  )
}

// ======================================================
// PROJECT OPTIONS
// ======================================================

export const getProjectOptions = (
  projects: Project[] = [],
) => {
  if (!Array.isArray(projects)) {
    return []
  }

  return [
    {
      label: 'All Projects',
      value: 'all',
    },
    ...projects.map((project) => ({
      label: project.Tittle,
      value: project._id,
    })),
  ]
}

// ======================================================
// SPRINT OPTIONS
// ======================================================

export const getSprintOptions = (
  projectSprints: Sprint[] = [],
  includeAll = true,
) => {
  if (!Array.isArray(projectSprints)) {
    return []
  }

  const options = projectSprints.map((sprint) => ({
      label: sprint.name,
      value: sprint._id,
    }))

  return includeAll
    ? [{ label: 'All Sprints', value: 'all' }, ...options]
    : options
}

// ======================================================
// FILTER ISSUES BY PROJECT
// ======================================================

export const filterIssuesByProject = (
  issues: Issue[] = [],
  selectedProject: string = 'all',
): Issue[] => {
  if (!Array.isArray(issues)) {
    return []
  }

  if (!selectedProject || selectedProject === 'all') {
    return issues
  }

  return issues.filter((issue) => {
    const sprintProject =
      typeof issue.sprint === 'object' && issue.sprint
        ? issue.sprint.project
        : undefined
    const projectId =
      getId(issue.project) || getId(sprintProject)

    return (
      projectId !== '' &&
      String(projectId) === String(selectedProject)
    )
  })
}

export const filterIssuesBySprint = (
  issues: Issue[] = [],
  selectedSprint: string = 'all',
): Issue[] => {
  if (!Array.isArray(issues)) {
    return []
  }

  if (!selectedSprint || selectedSprint === 'all') {
    return issues
  }

  return issues.filter((issue) => {
    const sprintId = getId(issue.sprint)

    return sprintId !== '' && String(sprintId) === String(selectedSprint)
  })
}

// ======================================================
// FILTER ISSUES BY PROJECT + SPRINT
// ======================================================

export const filterIssuesByProjectAndSprint = (
  issues: Issue[] = [],
  selectedProject: string = 'all',
  selectedSprint: string = 'all',
): Issue[] => {
  const projectIssues = filterIssuesByProject(
    issues,
    selectedProject,
  )

  return filterIssuesBySprint(projectIssues, selectedSprint)
}

// ======================================================
// FORMAT DATE
// ======================================================

export const formatDate = (
  date?: string | null,
): string => {
  if (!date) return '-'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return '-'
  }

  return parsedDate.toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    },
  )
}

// ======================================================
// SORT SPRINTS BY DATE
// ======================================================

export const sortSprintsByDate = (
  sprints: Sprint[] = [],
): Sprint[] => {
  if (!Array.isArray(sprints)) {
    return []
  }

  return [...sprints].sort((a, b) => {
    const dateA = a.startDate
      ? new Date(a.startDate).getTime()
      : Infinity

    const dateB = b.startDate
      ? new Date(b.startDate).getTime()
      : Infinity

    return dateA - dateB
  })
}

// ======================================================
// ISSUE STATUS COUNTS
// ======================================================

export const getIssueStatusCounts = (
  issues: Issue[] = [],
) => {
  if (!Array.isArray(issues)) {
    return {
      total: 0,
      todo: 0,
      inProgress: 0,
      completed: 0,
    }
  }

  return {
    total: issues.length,

    todo: issues.filter(
      (issue) => issue.status === 'To Do',
    ).length,

    inProgress: issues.filter(
      (issue) => issue.status === 'In Progress',
    ).length,

    completed: issues.filter(
      (issue) => issue.status === 'Done',
    ).length,
  }
}

// ======================================================
// ISSUES BY SPRINT
// ======================================================

export const getIssuesBySprint = (
  issues: Issue[] = [],
  projectSprints: Sprint[] = [],
  selectedSprint: string = 'all',
) => {
  if (
    !Array.isArray(issues) ||
    !Array.isArray(projectSprints)
  ) {
    return []
  }

  // All sprints
  if (
    !selectedSprint ||
    selectedSprint === 'all'
  ) {
    return projectSprints.map((sprint) => ({
      sprint: sprint.name,

      count: issues.filter((issue) => {
        const issueSprintId = getId(
          issue.sprint,
        )

        return (
          issueSprintId !== '' &&
          String(issueSprintId) ===
            String(sprint._id)
        )
      }).length,
    }))
  }

  // Selected sprint
  const selected = projectSprints.find(
    (sprint) =>
      String(sprint._id) ===
      String(selectedSprint),
  )

  if (!selected) {
    return []
  }

  const count = issues.filter((issue) => {
    const issueSprintId = getId(issue.sprint)

    return (
      issueSprintId !== '' &&
      String(issueSprintId) ===
        String(selected._id)
    )
  }).length

  return [
    {
      sprint: selected.name,
      count,
    },
  ]
}