import { useEffect, useMemo, useState } from 'react'

import {
  Typography,
  Modal,
} from 'antd'

import { useNavigate } from '@tanstack/react-router'

import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'
import ErrorMessage from '../../components/errors/ErrorMeassage'
import BoardHeader, { type Filters, type IssueFilter } from './BoardHeader'

import type { Sprint } from '../../types/sprint'
import type { Project } from '../../types/common'
import type { Issue } from '../../types/issue'

import {
  getSprints,
  deleteSprint,
} from '../../api/sprint.api'

import { getProjects } from '../../api/project.api'
import { getIssues } from '../../api/issue.api'

import useMe from '../../hooks/useMe'

import {
  getId,
  getSelectedProject,
  getProjectSprints,
  getSelectedSprint,
} from '../../functions/projectsprint.function'

const { Text } = Typography

interface HeadingsProps {
  onCreated: () => Promise<void>
  filters: Filters
  setFilters: React.Dispatch<
    React.SetStateAction<Filters>
  >
}

const Headings = ({
  onCreated,
  filters,
  setFilters,
}: HeadingsProps) => {
  const { role } = useMe()
  const navigate = useNavigate()

  const [projects, setProjects] = useState<Project[]>([])
  const [sprints, setSprints] = useState<Sprint[]>([])
  const [issues, setIssues] = useState<Issue[]>([])

  const [selectedProject, setSelectedProject] =
    useState('')

  const [showIssueCard, setShowIssueCard] =
    useState(false)

  const [showCreateSprint, setShowCreateSprint] =
    useState(false)

  const [showError, setShowError] =
    useState(false)

  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    try {
      setLoading(true)

      const [
        projectData,
        sprintData,
        issueData,
      ] = await Promise.all([
        getProjects(),
        getSprints(),
        getIssues(),
      ])

      setProjects(
        Array.isArray(projectData)
          ? projectData
          : projectData?.data || [],
      )

      setSprints(
        Array.isArray(sprintData)
          ? sprintData
          : sprintData?.data || [],
      )

      setIssues(
        Array.isArray(issueData)
          ? issueData
          : issueData?.data || [],
      )
    } catch (error) {
      console.error(
        'Failed to load board data:',
        error,
      )

      setProjects([])
      setSprints([])
      setIssues([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const visibleProjects = useMemo(() => {
    if (role === 'admin') {
      return projects
    }

    const projectIds = new Set(
      issues
        .map((issue) =>
          getId(issue.sprint?.project),
        )
        .filter(Boolean),
    )

    return projects.filter((project) =>
      projectIds.has(getId(project)),
    )
  }, [projects, issues, role])

  useEffect(() => {
    if (loading) return

    if (!visibleProjects.length) {
      setSelectedProject('')

      setFilters((prev) => ({
        ...prev,
        sprint: '',
      }))

      return
    }

    const exists = visibleProjects.some(
      (project) =>
        getId(project) === selectedProject,
    )

    if (!exists) {
      setSelectedProject(
        getId(visibleProjects[0]),
      )

      setFilters((prev) => ({
        ...prev,
        sprint: '',
      }))
    }
  }, [
    loading,
    visibleProjects,
    selectedProject,
    setFilters,
  ])

  const selectedProjectData = useMemo(
    () =>
      getSelectedProject(
        visibleProjects,
        selectedProject,
      ),
    [visibleProjects, selectedProject],
  )

  const projectSprints = useMemo(() => {
    if (!selectedProject) {
      return []
    }

    const projectSprints = getProjectSprints(
      sprints,
      selectedProject,
    )

    if (role === 'admin') {
      return projectSprints
    }

    const assignedSprintIds = new Set(
      issues
        .map((issue) =>
          getId(issue.sprint),
        )
        .filter(Boolean),
    )

    return projectSprints.filter((sprint) =>
      assignedSprintIds.has(getId(sprint)),
    )
  }, [
    sprints,
    selectedProject,
    role,
    issues,
  ])

  useEffect(() => {
    if (
      !selectedProject ||
      !projectSprints.length
    ) {
      setFilters((prev) => ({
        ...prev,
        sprint: '',
      }))

      return
    }

    const exists = projectSprints.some(
      (sprint) =>
        getId(sprint) === filters.sprint,
    )

    if (!exists) {
      setFilters((prev) => ({
        ...prev,
        sprint: getId(projectSprints[0]),
      }))
    }
  }, [
    selectedProject,
    projectSprints,
    filters.sprint,
    setFilters,
  ])

  const selectedSprint = useMemo(
    () =>
      getSelectedSprint(
        projectSprints,
        filters.sprint,
      ),
    [projectSprints, filters.sprint],
  )

  const handleProjectChange = (
    projectId: string,
  ) => {
    setSelectedProject(projectId)

    setFilters((prev) => ({
      ...prev,
      sprint: '',
    }))
  }

  const handleSprintChange = (
    sprintId: string,
  ) => {
    setFilters((prev) => ({
      ...prev,
      sprint: sprintId,
    }))
  }

  const handleDeleteSprint = () => {
    if (!selectedSprint) return

    Modal.confirm({
      title: 'Delete sprint?',
      content: (
        <div>
          <p>
            Are you sure you want to delete{' '}
            <strong>
              {selectedSprint.name}
            </strong>
            ?
          </p>

          <Text type="secondary">
            This action cannot be undone.
          </Text>
        </div>
      ),
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: {
        danger: true,
      },

      onOk: async () => {
        try {
          await deleteSprint(
            selectedSprint._id,
          )

          setSprints((prev) =>
            prev.filter(
              (sprint) =>
                sprint._id !==
                selectedSprint._id,
            ),
          )

          setFilters((prev) => ({
            ...prev,
            sprint: '',
          }))
        } catch (error) {
          console.error(
            'Failed to delete sprint:',
            error,
          )
        }
      },
    })
  }

  const handleCreateIssue = () => {
    if (
      !selectedProject ||
      !filters.sprint
    ) {
      setShowError(true)
      return
    }

    setShowIssueCard(true)
  }

  const closeIssue = async () => {
    setShowIssueCard(false)

    await onCreated()
    await loadData()

    await navigate({
      to: '/',
    })
  }

  const activeFilterCount = [
    filters.epic,
    filters.priority,
    filters.type,
  ].filter(Boolean).length

  const clearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      epic: '',
      priority: '',
      type: '',
    }))
  }

  const removeFilter = (
    type: IssueFilter,
  ) => {
    setFilters((prev) => ({
      ...prev,
      [type]: '',
    }))
  }

  const handleFilterChange = (
    type: IssueFilter,
    value: string,
  ) => {
    setFilters((prev) => ({
      ...prev,
      [type]: value,
    }))
  }

  return (
    <>
      <BoardHeader
        role={role}
        filters={filters}
        visibleProjects={visibleProjects}
        projectSprints={projectSprints}
        selectedProject={selectedProject}
        selectedProjectData={selectedProjectData}
        selectedSprint={selectedSprint}
        loading={loading}
        activeFilterCount={activeFilterCount}
        onProjectChange={handleProjectChange}
        onSprintChange={handleSprintChange}
        onFilterChange={handleFilterChange}
        clearFilters={clearFilters}
        removeFilter={removeFilter}
        onCreateSprint={() => setShowCreateSprint(true)}
        onDeleteSprint={handleDeleteSprint}
        onCreateIssue={handleCreateIssue}
      />

      {showIssueCard && (
        <IssueCard
          open={showIssueCard}
          onClose={closeIssue}
        />
      )}

      {showError && (
        <ErrorMessage
          open={showError}
          onClose={() =>
            setShowError(false)
          }
        />
      )}

      <CreateSprint
        open={showCreateSprint}
        onClose={() =>
          setShowCreateSprint(false)
        }
        onCreated={async () => {
          setShowCreateSprint(false)
          await loadData()
        }}
      />
    </>
  )
}

export default Headings