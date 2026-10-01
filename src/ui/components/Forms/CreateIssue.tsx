import { useEffect, useState } from 'react'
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

import IssueFields, {
  type IssueStatus,
  type IssueType,
  type Priority,
} from './IssueFields'

import { createIssue, updateIssue } from '../../api/issue.api'
import { getSprints } from '../../api/sprint.api'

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
  const [sprints, setSprints] = useState<Sprint[]>([])
  const [sprint, setSprint] = useState<string | null>(null)

  const initialStatus = editIssue?.status ?? 'To Do'

  const { status, changeState } = useStatus(initialStatus)

  const editId = editIssue?._id ?? null


  useEffect(() => {
    if (editIssue) {
      setTitle(editIssue.title ?? '')
      setDescription(editIssue.description ?? '')

      setType(editIssue.type ?? 'Task')

      setStoryPoints(
        editIssue.storyPoints ?? 5
      )

      setPriority(
        editIssue.priority ?? 'Medium'
      )

      if (
        editIssue.assignee &&
        typeof editIssue.assignee === 'object'
      ) {
        setAssignee(
          editIssue.assignee._id ?? null
        )
      } else if (
        typeof editIssue.assignee === 'string'
      ) {
        setAssignee(editIssue.assignee)
      } else {
        setAssignee(null)
      }

      setEpic(
        editIssue.epic ?? 'Ticket Experience'
      )

      if (
        editIssue.sprint &&
        typeof editIssue.sprint === 'object'
      ) {
        setSprint(
          editIssue.sprint._id ?? null
        )
      } else if (
        typeof editIssue.sprint === 'string'
      ) {
        setSprint(editIssue.sprint)
      } else {
        setSprint(null)
      }

      changeState(
        editIssue.status ?? 'To Do'
      )
    } else {

      setTitle('')
      setDescription('')
      setType('Task')
      setStoryPoints(5)
      setPriority('Medium')
      setAssignee(null)
      setEpic('Ticket Experience')
      setSprint(null)

      changeState('To Do')
    }
  }, [editIssue])


  useEffect(() => {
    const loadSprints = async () => {
      try {
        const response = await getSprints()

        const data = Array.isArray(response)
          ? response
          : response?.data ?? []

        setSprints(data)
      } catch (error) {
        console.error(
          'GET SPRINTS ERROR:',
          error
        )
      }
    }

    loadSprints()
  }, [])


  const userlist = () => {
    return [
      {
        label: 'Unassigned',
        value: 'unassigned',
      },

      ...users
        .filter(
          (user) => user.role !== 'admin'
        )
        .map((user) => ({
          label: user.Username,
          value: user._id,
        })),
    ]
  }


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
        storyPoints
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
      data
    )

    try {
      if (editId) {

        const response = await updateIssue(
          editId,
          data
        )

        console.log(
          'ISSUE UPDATED:',
          response
        )
      } else {

        const response = await createIssue(
          data
        )

        console.log(
          'ISSUE CREATED:',
          response
        )
      }

      await onCreated()

      onClose()
    } catch (error) {
      console.error(
        'SAVE ISSUE ERROR:',
        error
      )
    }
  }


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
          onStoryPointsChange={setStoryPoints}
          status={status as IssueStatus | null}
          onStatusChange={changeState}
          priority={priority}
          onPriorityChange={setPriority}
          assignee={assignee}
          onAssigneeChange={setAssignee}
          assigneeOptions={userlist()}
          epic={epic}
          onEpicChange={setEpic}
          sprint={sprint}
          onSprintChange={setSprint}
          sprints={sprints}
        />


        <div
          style={{
            display: 'flex',
            justifyContent:
              'flex-end',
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