import type { Issue } from '../types/common'

export const ISSUE_STATUSES: Issue['status'][] = [
  'To Do',
  'In Progress',
  'In Review',
  'Done',
]

export const getIssueStatusCounts = (issues: Issue[] = []) => {
  const counts = {
    total: issues.length,
    todo: 0,
    inProgress: 0,
    inReview: 0,
    completed: 0,
  }

  issues.forEach((issue) => {
    switch (issue.status) {
      case 'To Do':
        counts.todo += 1
        break
      case 'In Progress':
        counts.inProgress += 1
        break
      case 'In Review':
        counts.inReview += 1
        break
      case 'Done':
        counts.completed += 1
        break
    }
  })

  return counts
}

export const getIssuesByStatus = (issues: Issue[]) => {
  const counts = getIssueStatusCounts(issues)
  const countByStatus: Record<Issue['status'], number> = {
    'To Do': counts.todo,
    'In Progress': counts.inProgress,
    'In Review': counts.inReview,
    Done: counts.completed,
  }

  return ISSUE_STATUSES.map((status) => ({
    status,
    count: countByStatus[status],
  }))
}