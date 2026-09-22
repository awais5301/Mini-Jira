export interface Sprint {
  _id: string
  name: string
  startDate: string
  enddate: string
  status: 'Planned' | 'Active' | 'Completed'
  createdBy: string
  createdAt: string
  updatedAt: string
}