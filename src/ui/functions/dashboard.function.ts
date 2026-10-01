import type { Issue } from '../types/common'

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
// EXPORT
// ======================================================

export {
  ISSUE_STATUSES,

  EPIC_OPTIONS,
  PRIORITY_OPTIONS,
  TYPE_OPTIONS,

  getIssuesByStatus,
}