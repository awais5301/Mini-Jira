import { useEffect, useMemo, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import type { BoardFilters } from '../types/board'
import type { Issue, Project, Sprint } from '../types/common'
import {
  getId,
  getSelectedProject,
  getSelectedSprint,
} from '../utils/projectSprint'
import {
  getVisibleProjects,
  getVisibleProjectSprints,
} from '../utils/boardVisibility'

interface UseBoardSelectionProps {
  projects: Project[]
  sprints: Sprint[]
  issues: Issue[]
  role?: string
  filters: BoardFilters
  setFilters: Dispatch<SetStateAction<BoardFilters>>
}

const useBoardSelection = ({
  projects,
  sprints,
  issues,
  role,
  filters,
  setFilters,
}: UseBoardSelectionProps) => {
  const [requestedProject, setSelectedProject] = useState('')

  const visibleProjects = useMemo(
    () => getVisibleProjects(projects, issues, role),
    [projects, issues, role],
  )

  const selectedProject = visibleProjects.some(
    (project) => getId(project) === requestedProject,
  )
    ? requestedProject
    : getId(visibleProjects[0])

  const selectedProjectData = useMemo(
    () => getSelectedProject(visibleProjects, selectedProject),
    [visibleProjects, selectedProject],
  )

  const projectSprints = useMemo(
    () => getVisibleProjectSprints(sprints, issues, selectedProject, role),
    [sprints, issues, selectedProject, role],
  )

  useEffect(() => {
    const selectedSprintExists = projectSprints.some(
      (sprint) => getId(sprint) === filters.sprint,
    )
    const nextSprint = selectedProject && projectSprints.length
      ? selectedSprintExists
        ? filters.sprint
        : getId(projectSprints[0])
      : ''

    if (nextSprint !== filters.sprint) {
      setFilters((previous) => ({ ...previous, sprint: nextSprint }))
    }
  }, [selectedProject, projectSprints, filters.sprint, setFilters])

  const selectedSprint = useMemo(
    () => getSelectedSprint(projectSprints, filters.sprint),
    [projectSprints, filters.sprint],
  )

  const handleProjectChange = (projectId: string) => {
    setSelectedProject(projectId)
    setFilters((previous) => ({ ...previous, sprint: '' }))
  }

  const handleSprintChange = (sprintId: string) => {
    setFilters((previous) => ({ ...previous, sprint: sprintId }))
  }

  return {
    selectedProject,
    setSelectedProject,
    visibleProjects,
    selectedProjectData,
    projectSprints,
    selectedSprint,
    handleProjectChange,
    handleSprintChange,
  }
}

export default useBoardSelection