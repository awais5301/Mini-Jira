import { useState, useEffect } from 'react'

import {
  getIssues,
  updateIssueStatus,
  deleteIssue,
} from '../api/issue.api'

import type { Issue } from '../types/issue'

const useIssue = () => {
  const [issues, setIssues] = useState<Issue[]>([])

const fetchIssues = async () => {
  const data = await getIssues()

  console.log('fetcj' , data)
  setIssues(data)
}

useEffect(() => {
  fetchIssues()
}, [])

  const updateStatus = async (
    id: string,
    status: Issue['status']
  ) => {
    const updatedIssue = await updateIssueStatus(id, status)

    setIssues((prev) =>
      prev.map((issue) =>
        issue._id === id
          ? updatedIssue.issue
          : issue
      )
    )
  }

  const remove = async (id: string) => {
    await deleteIssue(id)

    setIssues((prev)=>
    prev.filter((issue)=> issue._id !== id))
  }

  return {
    issues,
    updateStatus,
    fetchIssues,
    remove,
  }
}

export default useIssue