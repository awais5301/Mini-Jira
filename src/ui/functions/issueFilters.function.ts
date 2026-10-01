import { getId } from '../utils/ids'

export interface IssueFilterValues {
  epic: string
  priority: string
  type: string
  sprint: string
}

interface FilterableIssue {
  epic?: string
  priority?: string
  type?: string
  sprint?: string | { _id?: string } | null
}

export const filterIssues = <T extends FilterableIssue>(
  issues: T[],
  filters: IssueFilterValues,
): T[] =>
  issues.filter((issue) => {
    const epicMatches = !filters.epic || issue.epic === filters.epic
    const priorityMatches = !filters.priority || issue.priority === filters.priority
    const typeMatches = !filters.type || issue.type === filters.type
    const sprintMatches = !filters.sprint || getId(issue.sprint) === filters.sprint

    return epicMatches && priorityMatches && typeMatches && sprintMatches
  })