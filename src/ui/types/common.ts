export interface Project {
  _id: string
  Tittle: string
  subtittle?: string
}

export interface Sprint {
  _id: string
  name: string
  startDate?: string
  enddate?: string | null
  status?: 'Planned' | 'Active' | 'Completed'
  project?: string | Project | null
}

export type IssueStatus = 'To Do' | 'In Progress' | 'In Review' | 'Done'
export type IssueType = 'Task' | 'Story' | 'Bug'
export type IssuePriority = 'Low' | 'Medium' | 'High'

export interface Issue {
  _id: string
  key?: string
  title: string
  description?: string

  status: IssueStatus

  priority?: IssuePriority
  type?: IssueType
  epic?: string

  startDate?: string
  endDate?: string

  sprint?: string | Sprint | null
  project?: string | Project | null

  assignee?:
    | string
    | {
        _id: string
        Username: string
      }
    | null
}