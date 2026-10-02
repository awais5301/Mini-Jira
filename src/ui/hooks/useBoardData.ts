import { useCallback, useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import { getIssues } from '../api/issue.api'
import { getProjects } from '../api/project.api'
import { getSprints } from '../api/sprint.api'
import type { Issue, Project, Sprint } from '../types/common'
import { getArrayResponse } from '../utils/apiResponse'

interface BoardData {
  projects: Project[]
  sprints: Sprint[]
  issues: Issue[]
}

interface UseBoardDataResult extends BoardData {
  loading: boolean
  loadData: () => Promise<BoardData>
  setProjects: Dispatch<SetStateAction<Project[]>>
  setSprints: Dispatch<SetStateAction<Sprint[]>>
}

const ignoreLoadingChange = () => undefined

const fetchBoardData = async (): Promise<BoardData> => {
  const [projectResponse, sprintResponse, issueResponse] = await Promise.all([
    getProjects(),
    getSprints(),
    getIssues(),
  ])

  return {
    projects: getArrayResponse<Project>(projectResponse),
    sprints: getArrayResponse<Sprint>(sprintResponse),
    issues: getArrayResponse<Issue>(issueResponse),
  }
}

const useBoardData = (
  onLoadingChange: (loading: boolean) => void = ignoreLoadingChange,
): UseBoardDataResult => {
  const [projects, setProjects] = useState<Project[]>([])
  const [sprints, setSprints] = useState<Sprint[]>([])
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

  const applyData = useCallback((data: BoardData) => {
    setProjects(data.projects)
    setSprints(data.sprints)
    setIssues(data.issues)
  }, [])

  const loadData = useCallback(async () => {
    setLoading(true)
    onLoadingChange(true)
    try {
      const data = await fetchBoardData()
      applyData(data)
      return data
    } catch (error) {
      console.error('Failed to load board data:', error)
      const emptyData = { projects: [], sprints: [], issues: [] }
      applyData(emptyData)
      return emptyData
    } finally {
      setLoading(false)
      onLoadingChange(false)
    }
  }, [applyData, onLoadingChange])

  useEffect(() => {
    let active = true
    fetchBoardData()
      .then((data) => {
        if (active) applyData(data)
      })
      .catch((error: unknown) => {
        console.error('Failed to load board data:', error)
        if (active) applyData({ projects: [], sprints: [], issues: [] })
      })
      .finally(() => {
        if (active) {
          setLoading(false)
          onLoadingChange(false)
        }
      })

    return () => {
      active = false
    }
  }, [applyData, onLoadingChange])

  return {
    projects,
    sprints,
    issues,
    loading,
    loadData,
    setProjects,
    setSprints,
  }
}

export default useBoardData