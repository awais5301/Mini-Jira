export interface Issue {
  _id: string
  key: string
  title: string
  description: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  type: 'Task' | 'Story' | 'Bug'
  storyPoints: number
  priority: 'Low' | 'Medium' | 'High'

  assignee:
    | string
    | {
        _id: string
        Username: string
        Email: string
        Avatar: string
        role: string
      }
    | null

  epic: string

  createdBy:
    | string
    | {
        _id: string
        Username: string
        Email: string
        Avatar: string
        role: string
      }

  sprint:
    | string
    | {
        _id: string
        name: string
        startDate: string
        enddate: string
        status: string
      }
    | null

  startDate: string
  endDate: string | null

  createdAt?: string
  updatedAt?: string
}