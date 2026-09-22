export interface Issue {
  key: string
  _id: string
  title: string
  description: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  type: 'Task' | 'Story' | 'Bug'
  storyPoints: number
  priority: 'Low' | 'Medium' | 'High'

  assignee: string | {
    Avatar: string
    _id: string
    Username: string
    Email: string
    role: string
  }

  createdBy: string | {
    Avatar: string
    _id: string
    Username: string
    Email: string
    role: string
  }

  epic: string

  sprint: string | {
    _id: string
    name: string
  }
}