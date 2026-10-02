export interface BoardFilters {
  epic: string
  priority: string
  type: string
  sprint: string
}

export type IssueFilter = 'epic' | 'priority' | 'type'