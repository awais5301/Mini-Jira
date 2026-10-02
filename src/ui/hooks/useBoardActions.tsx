import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { Modal, message, Typography } from 'antd'
import { useNavigate } from '@tanstack/react-router'

import { deleteProject } from '../api/project.api'
import { deleteSprint } from '../api/sprint.api'
import type { BoardFilters, IssueFilter } from '../types/board'
import type { Project, Sprint } from '../types/common'
import { getId, getProjectSprints } from '../utils/projectSprint'

interface UseBoardActionsProps {
  filters: BoardFilters
  setFilters: Dispatch<SetStateAction<BoardFilters>>
  projects: Project[]
  setProjects: Dispatch<SetStateAction<Project[]>>
  sprints: Sprint[]
  setSprints: Dispatch<SetStateAction<Sprint[]>>
  selectedProject: string
  setSelectedProject: (projectId: string) => void
  selectedProjectData?: Project
  selectedSprint?: Sprint
  onCreated: () => Promise<void>
  loadData: () => Promise<unknown>
}

const { Text } = Typography

const useBoardActions = ({
  filters,
  setFilters,
  projects,
  setProjects,
  sprints,
  setSprints,
  selectedProject,
  setSelectedProject,
  selectedProjectData,
  selectedSprint,
  onCreated,
  loadData,
}: UseBoardActionsProps) => {
  const navigate = useNavigate()
  const [showIssueCard, setShowIssueCard] = useState(false)
  const [showCreateSprint, setShowCreateSprint] = useState(false)
  const [showCreateProject, setShowCreateProject] = useState(false)
  const [showError, setShowError] = useState(false)

  const handleSprintUpdated = (updatedSprint: Sprint) => {
    setSprints((current) =>
      current.map((sprint) =>
        getId(sprint) === getId(updatedSprint)
          ? { ...sprint, ...updatedSprint }
          : sprint,
      ),
    )
  }

  const handleDeleteSprint = () => {
    if (!selectedSprint) return

    Modal.confirm({
      title: 'Delete sprint?',
      content: (
        <div>
          <p>
            Are you sure you want to delete <strong>{selectedSprint.name}</strong>?
          </p>
          <Text type="secondary">This action cannot be undone.</Text>
        </div>
      ),
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: async () => {
        const sprintId = getId(selectedSprint)
        try {
          await deleteSprint(sprintId)
          const remaining = sprints.filter((sprint) => getId(sprint) !== sprintId)
          setSprints(remaining)
          const nextSprint = getProjectSprints(remaining, selectedProject)[0]
          setFilters((current) => ({
            ...current,
            sprint: nextSprint ? getId(nextSprint) : '',
          }))
          message.success('Sprint deleted successfully')
        } catch (error) {
          console.error('Failed to delete sprint:', error)
          message.error('Unable to delete sprint')
        }
      },
    })
  }

  const handleDeleteProject = () => {
    if (!selectedProject) return
    const projectName = selectedProjectData?.Tittle || 'this project'

    Modal.confirm({
      title: `Delete ${projectName}`,
      content: (
        <div>
          <p>
            Are you sure you want to delete <strong>{projectName}</strong>?
          </p>
          <Text type="secondary">This action cannot be undone.</Text>
        </div>
      ),
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteProject(selectedProject)
          const remainingProjects = projects.filter(
            (project) => getId(project) !== selectedProject,
          )
          const remainingSprints = sprints.filter(
            (sprint) => getId(sprint.project) !== selectedProject,
          )
          setProjects(remainingProjects)
          setSprints(remainingSprints)

          const nextProject = remainingProjects[0]
          const nextProjectId = getId(nextProject)
          setSelectedProject(nextProjectId)
          const nextSprint = getProjectSprints(
            remainingSprints,
            nextProjectId,
          )[0]
          setFilters((current) => ({
            ...current,
            sprint: nextSprint ? getId(nextSprint) : '',
          }))
          message.success('Project deleted successfully')
        } catch (error) {
          console.error('Failed to delete project:', error)
          message.error(
            error instanceof Error ? error.message : 'Unable to delete project',
          )
        }
      },
    })
  }

  const handleCreateIssue = () => {
    if (!selectedProject || !filters.sprint) {
      setShowError(true)
      return
    }
    setShowIssueCard(true)
  }

  const closeIssue = async () => {
    setShowIssueCard(false)
    await onCreated()
    await loadData()
    await navigate({ to: '/' })
  }

  const handleProjectCreated = async (project: Project) => {
    await loadData()
    setSelectedProject(getId(project))
    setFilters((current) => ({ ...current, sprint: '' }))
  }

  const activeFilterCount = filters.priority ? 1 : 0
  const clearFilters = () => {
    setFilters((current) => ({
      ...current,
      epic: '',
      priority: '',
      type: '',
    }))
  }
  const removeFilter = (filter: IssueFilter) => {
    setFilters((current) => ({ ...current, [filter]: '' }))
  }
  const handleFilterChange = (filter: IssueFilter, value: string) => {
    setFilters((current) => ({ ...current, [filter]: value }))
  }

  return {
    showIssueCard,
    setShowIssueCard,
    showCreateSprint,
    setShowCreateSprint,
    showCreateProject,
    setShowCreateProject,
    showError,
    setShowError,
    handleSprintUpdated,
    handleDeleteSprint,
    handleDeleteProject,
    handleCreateIssue,
    closeIssue,
    handleProjectCreated,
    activeFilterCount,
    clearFilters,
    removeFilter,
    handleFilterChange,
  }
}

export default useBoardActions