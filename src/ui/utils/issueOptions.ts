import type { IssuePriority, IssueType } from '../types/common'

export const EPIC_OPTIONS = [
  { label: 'Ticket Experience', value: 'Ticket Experience' },
  { label: 'Board & Cards', value: 'Board & Cards' },
  { label: 'Auth & Access', value: 'Auth & Access' },
]

export const PRIORITY_OPTIONS: { label: IssuePriority; value: IssuePriority }[] = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' },
]

export const TYPE_OPTIONS: { label: IssueType; value: IssueType }[] = [
  { label: 'Task', value: 'Task' },
  { label: 'Story', value: 'Story' },
  { label: 'Bug', value: 'Bug' },
]