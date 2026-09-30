import { useEffect, useMemo, useState } from 'react'

import {
  Button,
  Typography,
  Select,
  Popover,
  Modal,
  Tag,
  Divider,
  Tooltip,
} from 'antd'

import {
  PlusOutlined,
  DeleteOutlined,
  ProjectOutlined,
  CalendarOutlined,
  FilterOutlined,
  ClearOutlined,
} from '@ant-design/icons'

import { useNavigate } from '@tanstack/react-router'

import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'
import ErrorMessage from '../../components/errors/ErrorMeassage'
import ProjectSprintFilters from '../../components/filtters/fillter'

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
  formatDate,
  getSelectedProject,
  getProjectSprints,
  getSelectedSprint,
} from '../../functions/projectsprint.function'

import {
  EPIC_OPTIONS,
  PRIORITY_OPTIONS,
  TYPE_OPTIONS,
} from '../../functions/dashboard.function'

const { Text, Title } = Typography

interface Filters {
  epic: string
  priority: string
  type: string
  sprint: string
}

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
    type: 'epic' | 'priority' | 'type',
  ) => {
    setFilters((prev) => ({
      ...prev,
      [type]: '',
    }))
  }

  const filterContent = (
    <div className="w-[280px]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Text
            strong
            className="block !text-sm"
          >
            Filter issues
          </Text>

          <Text
            type="secondary"
            className="!text-xs"
          >
            Filter the selected sprint
          </Text>
        </div>

        {activeFilterCount > 0 && (
          <Button
            type="link"
            size="small"
            onClick={clearFilters}
            className="!px-0"
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <Text
            type="secondary"
            className="!text-xs"
          >
            Epic
          </Text>

          <Select
            className="mt-1 w-full"
            placeholder="All Epics"
            value={
              filters.epic || undefined
            }
            allowClear
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                epic: value || '',
              }))
            }
            options={EPIC_OPTIONS}
          />
        </div>

        <div>
          <Text
            type="secondary"
            className="!text-xs"
          >
            Priority
          </Text>

          <Select
            className="mt-1 w-full"
            placeholder="All Priorities"
            value={
              filters.priority || undefined
            }
            allowClear
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                priority: value || '',
              }))
            }
            options={PRIORITY_OPTIONS}
          />
        </div>

        <div>
          <Text
            type="secondary"
            className="!text-xs"
          >
            Type
          </Text>

          <Select
            className="mt-1 w-full"
            placeholder="All Types"
            value={
              filters.type || undefined
            }
            allowClear
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                type: value || '',
              }))
            }
            options={TYPE_OPTIONS}
          />
        </div>

        <Divider className="!my-0" />

        <Button
          block
          icon={<ClearOutlined />}
          disabled={!activeFilterCount}
          onClick={clearFilters}
        >
          Clear filters
        </Button>
      </div>
    </div>
  )

  return (
    <>
      <div className="border-b border-gray-200 bg-white px-5 py-4">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <div className="mb-4">
              <Title
                level={4}
                className="!mb-1 !text-[20px] !font-semibold"
              >
                Board
              </Title>

              <Text
                type="secondary"
                className="!text-xs"
              >
                {role === 'admin'
                  ? 'Manage all project issues and sprints'
                  : 'View your assigned issues and sprints'}
              </Text>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex min-w-[230px] items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                  <ProjectOutlined className="text-gray-500" />
                </div>

                <div className="min-w-0">
                  <Text
                    type="secondary"
                    className="block !text-[10px] !font-medium !leading-none"
                  >
                    PROJECT
                  </Text>

                  <ProjectSprintFilters
                    projects={visibleProjects}
                    sprints={projectSprints}
                    selectedProject={
                      selectedProject
                    }
                    selectedSprint={
                      filters.sprint
                    }
                    onProjectChange={
                      handleProjectChange
                    }
                    onSprintChange={
                      handleSprintChange
                    }
                    loading={loading}
                    showLabels={false}
                    showSearch
                    projectWidth={190}
                    sprintWidth={210}
                    projectPlaceholder="Select project"
                    sprintPlaceholder="Select sprint"
                  />
                </div>
              </div>
            </div>

            {selectedProjectData && (
              <div className="mt-2 flex items-center gap-2">
                <Text
                  type="secondary"
                  className="!text-xs"
                >
                  {selectedProjectData.subtittle}
                </Text>

                <span className="text-gray-300">
                  •
                </span>

                <Text
                  type="secondary"
                  className="!text-xs"
                >
                  {projectSprints.length}{' '}
                  {projectSprints.length === 1
                    ? 'sprint'
                    : 'sprints'}
                </Text>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Popover
              trigger="click"
              placement="bottomRight"
              content={filterContent}
            >
              <Button
                icon={<FilterOutlined />}
                className="!rounded-lg"
              >
                Filters

                {activeFilterCount > 0 && (
                  <span className="ml-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1 text-[10px] font-semibold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </Popover>

            {role === 'admin' && (
              <>
                <Button
                  icon={<PlusOutlined />}
                  onClick={() =>
                    setShowCreateSprint(true)
                  }
                  className="!rounded-lg"
                >
                  New Sprint
                </Button>

                <Tooltip
                  title={
                    selectedSprint
                      ? `Delete ${selectedSprint.name}`
                      : 'Select a sprint first'
                  }
                >
                  <Button
                    danger
                    icon={
                      <DeleteOutlined />
                    }
                    disabled={
                      !selectedSprint
                    }
                    onClick={
                      handleDeleteSprint
                    }
                    className="!rounded-lg"
                  >
                    Delete
                  </Button>
                </Tooltip>
              </>
            )}

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateIssue}
              disabled={
                !selectedProject ||
                !filters.sprint
              }
              className="!rounded-lg"
            >
              Create Issue
            </Button>
          </div>
        </div>

        {selectedSprint && (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <CalendarOutlined className="text-gray-500" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Text
                    strong
                    className="!text-sm"
                  >
                    {selectedSprint.name}
                  </Text>

                  <Tag
                    color={
                      selectedSprint.status ===
                      'Active'
                        ? 'green'
                        : selectedSprint.status ===
                            'Completed'
                          ? 'blue'
                          : 'default'
                    }
                    className="!m-0 !rounded-md !text-[11px]"
                  >
                    {selectedSprint.status}
                  </Tag>
                </div>

                <Text
                  type="secondary"
                  className="!text-xs"
                >
                  {formatDate(
                    selectedSprint.startDate,
                  )}

                  {selectedSprint.enddate &&
                    ` – ${formatDate(
                      selectedSprint.enddate,
                    )}`}
                </Text>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {filters.epic && (
                  <Tag
                    closable
                    onClose={() =>
                      removeFilter('epic')
                    }
                    className="!m-0 !rounded-md"
                  >
                    Epic: {filters.epic}
                  </Tag>
                )}

                {filters.priority && (
                  <Tag
                    closable
                    onClose={() =>
                      removeFilter(
                        'priority',
                      )
                    }
                    className="!m-0 !rounded-md"
                  >
                    Priority:{' '}
                    {filters.priority}
                  </Tag>
                )}

                {filters.type && (
                  <Tag
                    closable
                    onClose={() =>
                      removeFilter('type')
                    }
                    className="!m-0 !rounded-md"
                  >
                    Type: {filters.type}
                  </Tag>
                )}

                <Button
                  type="text"
                  size="small"
                  onClick={clearFilters}
                  className="!text-xs !text-gray-500"
                >
                  Clear
                </Button>
              </div>
            )}
          </div>
        )}

        {!loading &&
          visibleProjects.length === 0 && (
            <div className="mt-5 flex flex-col items-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                <ProjectOutlined className="text-gray-400" />
              </div>

              <Text
                strong
                className="!text-sm"
              >
                No assigned projects
              </Text>

              <Text
                type="secondary"
                className="mt-1 !text-xs"
              >
                You don't have any assigned
                issues yet.
              </Text>
            </div>
          )}

        {!loading &&
          selectedProject &&
          projectSprints.length === 0 && (
            <div className="mt-5 flex flex-col items-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                <CalendarOutlined className="text-gray-400" />
              </div>

              <Text
                strong
                className="!text-sm"
              >
                {role === 'admin'
                  ? 'No sprints for this project'
                  : 'No assigned sprints'}
              </Text>

              <Text
                type="secondary"
                className="mt-1 !text-xs"
              >
                {role === 'admin'
                  ? 'Create a sprint to start adding issues.'
                  : 'You do not have any assigned issues in this project.'}
              </Text>

              {role === 'admin' && (
                <Button
                  type="link"
                  icon={<PlusOutlined />}
                  onClick={() =>
                    setShowCreateSprint(true)
                  }
                  className="mt-1"
                >
                  Create a sprint
                </Button>
              )}
            </div>
          )}
      </div>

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