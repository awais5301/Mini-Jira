import { useState, useEffect } from 'react'

import {
  getIssues,
  updateIssueStatus,
  deleteIssue,
} from '../api/issue.api'

import type { Issue } from '../types/issue'

const useIssue = () => {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

const fetchIssues = async () => {
  setLoading(true)
  try {
    const data = await getIssues()

    setIssues(data)
  } finally {
    setLoading(false)
  }
}

useEffect(() => {
  getIssues()
    .then(setIssues)
    .catch((error) => {
      console.error('Unable to fetch issues:', error)
    })
    .finally(() => setLoading(false))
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
    loading,
    updateStatus,
    fetchIssues,
    remove,
  }
}

export default useIssue