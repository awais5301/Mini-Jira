import Colomns from '../home/Colomns'

import type { Issue } from '../../types/issue'
import type { Sprint } from '../../types/sprint'
import type { Project } from '../../types/common'

import { useEffect, useMemo, useState } from 'react'

import {
  Button,
  Empty,
  Select,
  Space,
  Typography,
} from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'

import { getSprints } from '../../api/sprint.api'
import { getProjects } from '../../api/project.api'

import useMe from '../../hooks/useMe'

const { Text } = Typography

type Status =
  | 'To Do'
  | 'In Progress'
  | 'In Review'
  | 'Done'

interface HomeProps {
  issues: Issue[]

  updateStatus: (
    id: string,
    status: Issue['status'],
  ) => Promise<void>

  remove: (id: string) => Promise<void>

  fetchIssue: () => Promise<void>

  filters: {
    epic: string
    priority: string
    type: string
    sprint: string
  }

  setFilters: React.Dispatch<
    React.SetStateAction<{
      epic: string
      priority: string
      type: string
      sprint: string
    }>
  >
}

const Home = ({
  issues,
  updateStatus,
  remove,
  fetchIssue,
  filters,
  setFilters,
}: HomeProps) => {
  const [open, setOpen] = useState(false)

  const [editId, setEditId] =
    useState<string | null>(null)

  const [sprints, setSprints] =
    useState<Sprint[]>([])

  const [projects, setProjects] =
    useState<Project[]>([])

  const [selectedProject, setSelectedProject] =
    useState<string>('')

  const [showCreateSprint, setShowCreateSprint] =
    useState(false)

  const { role } = useMe()

  // -----------------------------
  // LOAD PROJECTS
  // -----------------------------

  const loadProjects = async () => {
    try {
      const data = await getProjects()

      setProjects(data)

      // First project selected by default
      if (data.length > 0) {
        setSelectedProject(data[0]._id)
      }
    } catch (error) {
      console.error('GET PROJECTS ERROR:', error)
    }
  }

  // -----------------------------
  // LOAD SPRINTS
  // -----------------------------

  const loadSprints = async () => {
    try {
      const data = await getSprints()

      setSprints(data)
    } catch (error) {
      console.error('GET SPRINTS ERROR:', error)
    }
  }

  useEffect(() => {
    loadProjects()
    loadSprints()
  }, [])

  // -----------------------------
  // PROJECT SPRINTS
  // -----------------------------

  const projectSprints = useMemo(() => {
    if (!selectedProject) {
      return []
    }

    return sprints.filter((sprint) => {
      const projectId =
        typeof sprint.project === 'string'
          ? sprint.project
          : sprint.project?._id

      return projectId === selectedProject
    })
  }, [sprints, selectedProject])

  // -----------------------------
  // PROJECT CHANGE
  // -----------------------------

  const handleProjectChange = (
    projectId: string,
  ) => {
    setSelectedProject(projectId)

    // Reset sprint when project changes
    setFilters((prev) => ({
      ...prev,
      sprint: '',
    }))
  }

  // -----------------------------
  // SPRINT CHANGE
  // -----------------------------

  const handleSprintChange = (
    sprintId: string,
  ) => {
    setFilters((prev) => ({
      ...prev,
      sprint: sprintId,
    }))
  }

  // -----------------------------
  // FILTER ISSUES
  // -----------------------------

  const filteredIssues = issues.filter((issue) => {
    const epicMatch =
      !filters.epic ||
      issue.epic === filters.epic

    const priorityMatch =
      !filters.priority ||
      issue.priority === filters.priority

    const typeMatch =
      !filters.type ||
      issue.type === filters.type

    const sprintMatch =
      !filters.sprint ||
      (typeof issue.sprint === 'string'
        ? issue.sprint === filters.sprint
        : issue.sprint?._id === filters.sprint)

    return (
      epicMatch &&
      priorityMatch &&
      typeMatch &&
      sprintMatch
    )
  })

  // -----------------------------
  // SELECTED ISSUE
  // -----------------------------

  const selectedIssue = issues.find(
    (issue) => issue._id === editId,
  )

  // -----------------------------
  // DRAG & DROP
  // -----------------------------

  const handleDrop = async (
    cardId: string,
    newStatus: Status,
  ) => {
    await updateStatus(cardId, newStatus)
  }

  // -----------------------------
  // EDIT ISSUE
  // -----------------------------

  const handleEdit = (id: string) => {
    setEditId(id)
    setOpen(true)
  }

  // -----------------------------
  // NO SPRINT
  // -----------------------------

  if (sprints.length === 0) {
    return (
      <>
        <div
          style={{
            minHeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty
            description={
              role === 'admin'
                ? 'No sprint available'
                : 'No sprint assigned to you'
            }
          >
            {role === 'admin' && (
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() =>
                  setShowCreateSprint(true)
                }
              >
                Create Sprint
              </Button>
            )}
          </Empty>
        </div>

        <CreateSprint
          open={showCreateSprint}
          onClose={() =>
            setShowCreateSprint(false)
          }
          onCreated={async (newSprint) => {
            setSprints((prev) => [
              ...prev,
              newSprint,
            ])

            setSelectedProject(
              typeof newSprint.project === 'string'
                ? newSprint.project
                : newSprint.project?._id ?? '',
            )

            setShowCreateSprint(false)
          }}
        />
      </>
    )
  }

  return (
    <>
      {/* FILTER BAR */}

      <div className="px-6 pt-6">
        <Space
          size="middle"
          wrap
        >
          {/* PROJECT */}

          <div className="flex flex-col gap-1">
            <Text type="secondary">
              Project
            </Text>

            <Select
              value={selectedProject || undefined}
              placeholder="Select Project"
              style={{ width: 220 }}
              onChange={handleProjectChange}
              options={projects.map((project) => ({
                value: project._id,
                label: project.Tittle,
              }))}
            />
          </div>

          {/* SPRINT */}

          <div className="flex flex-col gap-1">
            <Text type="secondary">
              Sprint
            </Text>

            <Select
              value={
                filters.sprint || undefined
              }
              placeholder={
                selectedProject
                  ? 'Select Sprint'
                  : 'Select Project first'
              }
              style={{ width: 220 }}
              disabled={!selectedProject}
              allowClear
              onChange={(value) =>
                handleSprintChange(value || '')
              }
              options={projectSprints.map(
                (sprint) => ({
                  value: sprint._id,
                  label: sprint.name,
                }),
              )}
            />
          </div>
        </Space>
      </div>

      {/* BOARD */}

      <div className="grid grid-cols-4 gap-6 p-6">
        <Colomns
          head="To Do"
          status="To Do"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Progress"
          status="In Progress"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Review"
          status="In Review"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="Done"
          status="Done"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />
      </div>

      {/* EDIT ISSUE */}

      {open && (
        <IssueCard
          editIssue={selectedIssue}
          onClose={() => {
            setOpen(false)
            setEditId(null)
          }}
          onCreated={async () => {
            await fetchIssue()

            setOpen(false)
            setEditId(null)
          }}
        />
      )}
    </>
  )
}

export default Home