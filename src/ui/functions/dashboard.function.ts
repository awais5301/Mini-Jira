import { getId } from '../utils/ids'
import type { Issue, Project, Sprint } from '../types/common'

export type { Issue, Project, Sprint } from '../types/common'

// ======================================================
// OPTIONS
// ======================================================

const ISSUE_STATUSES: Issue['status'][] = [
  'To Do',
  'In Progress',
  'In Review',
  'Done',
]

const EPIC_OPTIONS = [
  {
    label: 'Ticket Experience',
    value: 'Ticket Experience',
  },
  {
    label: 'Board & Cards',
    value: 'Board & Cards',
  },
  {
    label: 'Auth & Access',
    value: 'Auth & Access',
  },
]

const PRIORITY_OPTIONS = [
  {
    label: 'Low',
    value: 'Low',
  },
  {
    label: 'Medium',
    value: 'Medium',
  },
  {
    label: 'High',
    value: 'High',
  },
]

const TYPE_OPTIONS = [
  {
    label: 'Task',
    value: 'Task',
  },
  {
    label: 'Story',
    value: 'Story',
  },
  {
    label: 'Bug',
    value: 'Bug',
  },
]

// ======================================================
// ID
// ======================================================

// ======================================================
// PROJECT
// ======================================================

const getSelectedProject = (
  projects: Project[],
  projectId: string,
): Project | null => {
  return (
    projects.find(
      (project) =>
        String(project._id) ===
        String(projectId),
    ) || null
  )
}

const getProjectOptions = (
  projects: Project[],
) => {
  return projects.map((project) => ({
    value: String(project._id),
    label: project.Tittle,
  }))
}

const getProjectSprints = (
  sprints: Sprint[],
  projectId: string,
): Sprint[] => {
  if (!projectId) return []

  return sprints
    .filter((sprint) => {
      if (!sprint.project) return false

      return (
        getId(sprint.project) ===
        String(projectId)
      )
    })
    .sort((a, b) => {
      const dateA = a.startDate
        ? new Date(a.startDate).getTime()
        : 0

      const dateB = b.startDate
        ? new Date(b.startDate).getTime()
        : 0

      return dateB - dateA
    })
}

// ======================================================
// SPRINT
// ======================================================

const getSelectedSprint = (
  sprints: Sprint[],
  sprintId: string,
): Sprint | null => {
  if (
    !sprintId ||
    sprintId === 'all'
  ) {
    return null
  }

  return (
    sprints.find(
      (sprint) =>
        String(sprint._id) ===
        String(sprintId),
    ) || null
  )
}

const getSprintOptions = (
  sprints: Sprint[],
  includeAll = false,
) => {
  const options = sprints.map(
    (sprint) => ({
      value: String(sprint._id),
      label: sprint.name,
    }),
  )

  return includeAll
    ? [
        {
          value: 'all',
          label: 'All Sprints',
        },
        ...options,
      ]
    : options
}

// ======================================================
// ISSUE FILTERING
// ======================================================

const filterIssuesByProject = (
  issues: Issue[],
  projectSprints: Sprint[],
): Issue[] => {
  const sprintIds = new Set(
    projectSprints.map((sprint) =>
      String(sprint._id),
    ),
  )

  return issues.filter((issue) =>
    sprintIds.has(
      getId(issue.sprint),
    ),
  )
}

const filterIssuesBySprint = (
  issues: Issue[],
  sprintId: string,
): Issue[] => {
  if (
    !sprintId ||
    sprintId === 'all'
  ) {
    return issues
  }

  return issues.filter(
    (issue) =>
      getId(issue.sprint) ===
      String(sprintId),
  )
}

const filterIssuesByProjectAndSprint = (
  issues: Issue[],
  projectSprints: Sprint[],
  sprintId: string,
): Issue[] => {
  const projectIssues =
    filterIssuesByProject(
      issues,
      projectSprints,
    )

  return filterIssuesBySprint(
    projectIssues,
    sprintId,
  )
}

// ======================================================
// ISSUE COUNTS
// ======================================================

const getIssueStatusCounts = (
  issues: Issue[],
) => {
  return {
    total: issues.length,

    todo: issues.filter(
      (issue) =>
        issue.status === 'To Do',
    ).length,

    inProgress: issues.filter(
      (issue) =>
        issue.status ===
        'In Progress',
    ).length,

    inReview: issues.filter(
      (issue) =>
        issue.status === 'In Review',
    ).length,

    completed: issues.filter(
      (issue) =>
        issue.status === 'Done',
    ).length,
  }
}

// ======================================================
// ISSUES BY STATUS
// ======================================================

const getIssuesByStatus = (
  issues: Issue[],
) => {
  return ISSUE_STATUSES.map(
    (status) => ({
      status,
      count: issues.filter(
        (issue) =>
          issue.status === status,
      ).length,
    }),
  )
}

// ======================================================
// ISSUES BY SPRINT
// ======================================================

const getIssuesBySprint = (
  issues: Issue[],
  sprints: Sprint[],
  sprintId: string,
) => {
  const visibleSprints =
    !sprintId ||
    sprintId === 'all'
      ? sprints
      : sprints.filter(
          (sprint) =>
            String(sprint._id) ===
            String(sprintId),
        )

  return visibleSprints.map(
    (sprint) => ({
      sprint: sprint.name,

      count: issues.filter(
        (issue) =>
          getId(issue.sprint) ===
          String(sprint._id),
      ).length,
    }),
  )
}

// ======================================================
// DATE
// ======================================================

const formatDate = (
  date?: string | null,
): string => {
  if (!date) return ''

  return new Date(
    date,
  ).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    },
  )
}

// ======================================================
// EXPORT
// ======================================================

export {
  ISSUE_STATUSES,

  EPIC_OPTIONS,
  PRIORITY_OPTIONS,
  TYPE_OPTIONS,

  getId,

  getSelectedProject,
  getProjectOptions,
  getProjectSprints,

  getSelectedSprint,
  getSprintOptions,

  filterIssuesByProject,
  filterIssuesBySprint,
  filterIssuesByProjectAndSprint,

  getIssueStatusCounts,
  getIssuesByStatus,
  getIssuesBySprint,

  formatDate,
}