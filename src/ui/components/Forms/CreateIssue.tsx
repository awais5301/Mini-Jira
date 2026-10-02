import { useEffect, useMemo, useState } from 'react'

import {
  Button,
  Modal,
  Typography,
} from 'antd'

import useStatus from '../../hooks/useStatus'
import useUsers from '../../hooks/useUsers'
import useMe from '../../hooks/useMe'

import type { Issue } from '../../types/issue'
import type { Sprint } from '../../types/sprint'
import type { Project } from '../../types/common'

import IssueFields, {
  type IssueStatus,
  type IssueType,
  type Priority,
} from './IssueFields'

import { createIssue, updateIssue } from '../../api/issue.api'
import { getSprints } from '../../api/sprint.api'
import { getProjects } from '../../api/project.api'

import ErrorMessage from '../errors/ErrorMeassage'

const { Text } = Typography

interface Props {
  onClose: () => void
  onCreated: () => Promise<void> | void
  editIssue?: Issue | null
}

const IssueCard = ({
  onClose,
  onCreated,
  editIssue,
}: Props) => {
  const { users } = useUsers()
  const { role } = useMe()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<IssueType>('Task')
  const [storyPoints, setStoryPoints] = useState<number>(5)
  const [priority, setPriority] = useState<Priority>('Medium')
  const [assignee, setAssignee] = useState<string | null>(null)
  const [epic, setEpic] = useState('Ticket Experience')

  const [projects, setProjects] = useState<Project[]>([])
  const [sprints, setSprints] = useState<Sprint[]>([])

  const [project, setProject] = useState<string | null>(null)
  const [sprint, setSprint] = useState<string | null>(null)

  const initialStatus = editIssue?.status ?? 'To Do'

  const { status, changeState } = useStatus(initialStatus)

  const editId = editIssue?._id ?? null

  // ----------------------------------
  // Load edit data
  // ----------------------------------

  useEffect(() => {
    if (editIssue) {
      setTitle(editIssue.title ?? '')
      setDescription(editIssue.description ?? '')
      setType(editIssue.type ?? 'Task')

      setStoryPoints(
        editIssue.storyPoints ?? 5,
      )

      setPriority(
        editIssue.priority ?? 'Medium',
      )

      if (
        editIssue.assignee &&
        typeof editIssue.assignee === 'object'
      ) {
        setAssignee(
          editIssue.assignee._id ?? null,
        )
      } else if (
        typeof editIssue.assignee === 'string'
      ) {
        setAssignee(editIssue.assignee)
      } else {
        setAssignee(null)
      }

      setEpic(
        editIssue.epic ?? 'Ticket Experience',
      )

      if (
        editIssue.sprint &&
        typeof editIssue.sprint === 'object'
      ) {
        const sprintId =
          editIssue.sprint._id ?? null

        setSprint(sprintId)

        const sprintProject =
          editIssue.sprint.project

        if (
          sprintProject &&
          typeof sprintProject === 'object'
        ) {
          setProject(
            sprintProject._id ?? null,
          )
        } else if (
          typeof sprintProject === 'string'
        ) {
          setProject(sprintProject)
        }
      } else if (
        typeof editIssue.sprint === 'string'
      ) {
        setSprint(editIssue.sprint)
      } else {
        setSprint(null)
      }

      changeState(
        editIssue.status ?? 'To Do',
      )
    } else {
      setTitle('')
      setDescription('')
      setType('Task')
      setStoryPoints(5)
      setPriority('Medium')
      setAssignee(null)
      setEpic('Ticket Experience')
      setProject(null)
      setSprint(null)

      changeState('To Do')
    }
  }, [editIssue])

  // ----------------------------------
  // Load projects and sprints
  // ----------------------------------

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectResponse, sprintResponse] =
          await Promise.all([
            getProjects(),
            getSprints(),
          ])

        const projectData = Array.isArray(
          projectResponse,
        )
          ? projectResponse
          : projectResponse?.data ?? []

        const sprintData = Array.isArray(
          sprintResponse,
        )
          ? sprintResponse
          : sprintResponse?.data ?? []

        setProjects(projectData)
        setSprints(sprintData)
      } catch (error) {
        console.error(
          'GET PROJECTS / SPRINTS ERROR:',
          error,
        )
      }
    }

    loadData()
  }, [])

  // ----------------------------------
  // Filter sprints by selected project
  // ----------------------------------

  const filteredSprints = useMemo(() => {
    if (!project) {
      return []
    }

    return sprints.filter((sprint) => {
      if (!sprint.project) {
        return false
      }

      const sprintProjectId =
        typeof sprint.project === 'object'
          ? sprint.project._id
          : sprint.project

      return (
        String(sprintProjectId) ===
        String(project)
      )
    })
  }, [sprints, project])

  // ----------------------------------
  // If project changes
  // remove old sprint
  // ----------------------------------

  useEffect(() => {
    if (!project) {
      setSprint(null)
      return
    }

    const sprintExists = filteredSprints.some(
      (item) =>
        String(item._id) ===
        String(sprint),
    )

    if (!sprintExists) {
      setSprint(
        filteredSprints[0]?._id ?? null,
      )
    }
  }, [
    project,
    filteredSprints,
    sprint,
  ])

  // ----------------------------------
  // Users
  // ----------------------------------

  const userlist = () => {
    return [
      {
        label: 'Unassigned',
        value: 'unassigned',
      },

      ...users
        .filter(
          (user) => user.role !== 'admin',
        )
        .map((user) => ({
          label: user.Username,
          value: user._id,
        })),
    ]
  }

  // ----------------------------------
  // Submit
  // ----------------------------------

  const handleSubmit = async () => {
    if (!title.trim()) {
      return
    }

    const selectedAssignee =
      assignee === 'unassigned'
        ? null
        : assignee

    const data = {
      title: title.trim(),
      description: description.trim(),
      status: status ?? 'To Do',
      type,

      storyPoints: Number.isFinite(
        storyPoints,
      )
        ? storyPoints
        : 5,

      priority,

      assignee: selectedAssignee,

      epic,

      sprint: sprint ?? null,
    }

    console.log(
      editId
        ? 'UPDATING ISSUE:'
        : 'CREATING ISSUE:',
      data,
    )

    try {
      if (editId) {
        const response =
          await updateIssue(
            editId,
            data,
          )

        console.log(
          'ISSUE UPDATED:',
          response,
        )
      } else {
        const response =
          await createIssue(data)

        console.log(
          'ISSUE CREATED:',
          response,
        )
      }

      await onCreated()
      onClose()
    } catch (error) {
      console.error(
        'SAVE ISSUE ERROR:',
        error,
      )
    }
  }

  // ----------------------------------
  // Permission
  // ----------------------------------

  if (!role) {
    return null
  }

  if (role === 'user') {
    return (
      <ErrorMessage
        onClose={onClose}
        description="Only administrators can create or edit issues."
        heading="Unable to create issue"
      />
    )
  }

  // ----------------------------------
  // UI
  // ----------------------------------

  return (
    <Modal
      open
      onCancel={onClose}
      footer={null}
      width={672}
      centered
      closable={false}
      styles={{
        body: {
          padding: 0,
        },
      }}
    >
      <div
        style={{
          maxHeight: '85vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            borderBottom:
              '1px solid #e5e7eb',
          }}
        >
          <Text
            strong
            style={{
              fontSize: 18,
              color: '#1f2937',
            }}
          >
            {editId
              ? 'Edit issue'
              : 'Create issue'}
          </Text>

          <Button
            type="text"
            onClick={onClose}
            style={{
              fontSize: 20,
              color: '#9ca3af',
              width: 32,
              height: 32,
              padding: 0,
            }}
          >
            ✕
          </Button>
        </div>

        <IssueFields
          title={title}
          onTitleChange={setTitle}
          description={description}
          onDescriptionChange={setDescription}
          type={type}
          onTypeChange={setType}
          storyPoints={storyPoints}
          onStoryPointsChange={
            setStoryPoints
          }
          status={
            status as IssueStatus | null
          }
          onStatusChange={changeState}
          priority={priority}
          onPriorityChange={setPriority}
          assignee={assignee}
          onAssigneeChange={setAssignee}
          assigneeOptions={userlist()}
          epic={epic}
          onEpicChange={setEpic}
          project={project}
          onProjectChange={setProject}
          projects={projects}
          sprint={sprint}
          onSprintChange={setSprint}
          sprints={filteredSprints}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 12,
            padding: '16px 24px',
            borderTop:
              '1px solid #e5e7eb',
          }}
        >
          <Button onClick={onClose}>
            Cancel
          </Button>

          <Button
            type="primary"
            onClick={handleSubmit}
          >
            {editId
              ? 'Update issue'
              : 'Create issue'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default IssueCard