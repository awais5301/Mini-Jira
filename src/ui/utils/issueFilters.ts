import { getId } from './ids'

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
    const matchesEpic = !filters.epic || issue.epic === filters.epic
    const matchesPriority =
      !filters.priority || issue.priority === filters.priority
    const matchesType = !filters.type || issue.type === filters.type
    const matchesSprint =
      !filters.sprint || getId(issue.sprint) === filters.sprint

    return matchesEpic && matchesPriority && matchesType && matchesSprint
  })