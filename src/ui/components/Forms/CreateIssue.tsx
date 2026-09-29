import { useEffect, useState } from 'react'
import {
  Button,
  Input,
  Modal,
  Select,
  Space,
  Typography,
} from 'antd'

import useStatus from '../../hooks/useStatus'
import useUsers from '../../hooks/useUsers'
import useMe from '../../hooks/useMe'

import type { Issue } from '../../types/issue'
import type { Sprint } from '../../types/sprint'

import { createIssue, updateIssue } from '../../api/issue.api'
import { getSprints } from '../../api/sprint.api'

import ErrorMessage from '../errors/ErrorMeassage'

const { Text } = Typography
const { TextArea } = Input

type IssueType = 'Task' | 'Story' | 'Bug'
type Priority = 'Low' | 'Medium' | 'High'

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


        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            padding: '20px 24px',
          }}
        >

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Text strong>
              Summary
            </Text>

            <Input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="e.g. Add pagination to board cards"
            />
          </div>

                  <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Text strong>
              Description
            </Text>

            <TextArea
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              autoSize={{
                minRows: 5,
                maxRows: 8,
              }}
              placeholder="Add more detail — steps to reproduce, acceptance criteria, links..."
            />
          </div>


          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(2, minmax(0, 1fr))',
              gap: 16,
            }}
          >

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <Text strong>
                Type
              </Text>

              <Select<IssueType>
                value={type}
                onChange={setType}
                style={{
                  width: '100%',
                }}
                options={[
                  {
                    value: 'Task',
                    label: 'Task',
                  },
                  {
                    value: 'Story',
                    label: 'Story',
                  },
                  {
                    value: 'Bug',
                    label: 'Bug',
                  },
                ]}
              />
            </div>


            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <Text strong>
                Story points
              </Text>

              <Select<number>
                value={storyPoints}
                onChange={setStoryPoints}
                style={{
                  width: '100%',
                }}
                options={[
                  {
                    value: 1,
                    label: '1',
                  },
                  {
                    value: 2,
                    label: '2',
                  },
                  {
                    value: 3,
                    label: '3',
                  },
                  {
                    value: 5,
                    label: '5',
                  },
                  {
                    value: 8,
                    label: '8',
                  },
                ]}
              />
            </div>
          </div>


          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Text strong>
              Status
            </Text>

            <Space wrap size={8}>
              <Button
                type="default"
                onClick={() =>
                  changeState('To Do')
                }
                style={{
                  borderColor:
                    status === 'To Do'
                      ? '#9ca3af'
                      : '#d9d9d9',
                  backgroundColor:
                    status === 'To Do'
                      ? '#f3f4f6'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#9ca3af',
                  }}
                />

                To Do
              </Button>

              <Button
                type="default"
                onClick={() =>
                  changeState(
                    'In Progress'
                  )
                }
                style={{
                  borderColor:
                    status ===
                    'In Progress'
                      ? '#facc15'
                      : '#d9d9d9',
                  backgroundColor:
                    status ===
                    'In Progress'
                      ? '#fefce8'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#eab308',
                  }}
                />

                In Progress
              </Button>

              <Button
                type="default"
                onClick={() =>
                  changeState(
                    'In Review'
                  )
                }
                style={{
                  borderColor:
                    status ===
                    'In Review'
                      ? '#60a5fa'
                      : '#d9d9d9',
                  backgroundColor:
                    status ===
                    'In Review'
                      ? '#eff6ff'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#3b82f6',
                  }}
                />

                In Review
              </Button>

              <Button
                type="default"
                onClick={() =>
                  changeState('Done')
                }
                style={{
                  borderColor:
                    status === 'Done'
                      ? '#4ade80'
                      : '#d9d9d9',
                  backgroundColor:
                    status === 'Done'
                      ? '#f0fdf4'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#22c55e',
                  }}
                />

                Done
              </Button>
            </Space>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Text strong>
              Priority
            </Text>

            <Space wrap size={8}>
              <Button
                type="default"
                onClick={() =>
                  setPriority('Low')
                }
                style={{
                  borderColor:
                    priority === 'Low'
                      ? '#4ade80'
                      : '#d9d9d9',
                  backgroundColor:
                    priority === 'Low'
                      ? '#f0fdf4'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#22c55e',
                  }}
                />

                Low
              </Button>

              <Button
                type="default"
                onClick={() =>
                  setPriority('Medium')
                }
                style={{
                  borderColor:
                    priority === 'Medium'
                      ? '#facc15'
                      : '#d9d9d9',
                  backgroundColor:
                    priority === 'Medium'
                      ? '#fefce8'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#eab308',
                  }}
                />

                Medium
              </Button>

              <Button
                type="default"
                onClick={() =>
                  setPriority('High')
                }
                style={{
                  borderColor:
                    priority === 'High'
                      ? '#f87171'
                      : '#d9d9d9',
                  backgroundColor:
                    priority === 'High'
                      ? '#fef2f2'
                      : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      '#ef4444',
                  }}
                />

                High
              </Button>
            </Space>
          </div>


          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(2, minmax(0, 1fr))',
              gap: 16,
            }}
          >

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <Text strong>
                Assignee
              </Text>

              <Select
                value={
                  assignee ?? 'unassigned'
                }
                onChange={(value) => {
                  setAssignee(
                    value === 'unassigned'
                      ? null
                      : value
                  )
                }}
                style={{
                  width: '100%',
                }}
                options={userlist()}
              />
            </div>


            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <Text strong>
                Epic
              </Text>

              <Select
                value={epic}
                onChange={setEpic}
                style={{
                  width: '100%',
                }}
                options={[
                  {
                    value:
                      'Ticket Experience',
                    label:
                      'Ticket Experience',
                  },
                  {
                    value:
                      'Board & Cards',
                    label:
                      'Board & Cards',
                  },
                  {
                    value:
                      'Auth & Access',
                    label:
                      'Auth & Access',
                  },
                ]}
              />
            </div>
          </div>


          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Text strong>
              Sprint
            </Text>

            <Select
              allowClear
              placeholder="Select sprint"
              value={
                sprint ?? undefined
              }
              onChange={(value) => {
                setSprint(
                  value ?? null
                )
              }}
              style={{
                width: '100%',
              }}
              options={sprints.map(
                (item) => ({
                  value: item._id,
                  label: item.name,
                })
              )}
            />
          </div>
        </div>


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