import { useEffect, useState } from 'react'
import {
  Button,
  Space,
  Typography,
  Select,
  Popover,
  Modal,
} from 'antd'
import {
  PlusOutlined,
  DeleteOutlined,
} from '@ant-design/icons'
import { redirect } from '@tanstack/react-router'
import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'
import ErrorMessage from '../../components/errors/ErrorMeassage'
import type { Sprint } from '../../types/sprint'
import {
  getSprints,
  deleteSprint,
} from '../../api/sprint.api'
import useMe from '../../hooks/useMe'

interface HeadingsProps {
  onCreated: () => Promise<void>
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

const Headings = ({
  onCreated,
  filters,
  setFilters,
}: HeadingsProps) => {
  const [showIssueCard, setShowIssueCard] = useState(false)
  const [showCreateSprint, setShowCreateSprint] = useState(false)
  const [showError, setShowError] = useState(false)
  const [sprints, setSprints] = useState<Sprint[]>([])

  const { role } = useMe()

  const loadSprints = async  () => {
    try {
      const data = await getSprints()
      setSprints(data)
       if (data.length > 0 && !filters.sprint) {
        setFilters((prev) => ({
          ...prev,
          sprint: data[0]._id,
        }))
      }
    } catch (error) {
      console.error('GET SPRINTS ERROR:', error)
    }
  }

  useEffect(() => {
    loadSprints()
  },[])

  const selectedSprint = sprints.find(
    (sprint) => sprint._id === filters.sprint
  )

  const handleDeleteSprint = () => {
    if (!filters.sprint) return

    Modal.confirm({
      title: 'Delete Sprint?',
      content:
        'This will permanently delete the sprint and all issues inside it.',
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const deletedIndex = sprints.findIndex(
            (sprint) => sprint._id === filters.sprint
          )

          await deleteSprint(filters.sprint)

          const updatedSprints = sprints.filter(
            (sprint) => sprint._id !== filters.sprint
          )

          setSprints(updatedSprints)

          if (updatedSprints.length === 0) {
            setFilters((prev) => ({
              ...prev,
              sprint: '',
            }))
            return
          }

          const nextSprint =
            updatedSprints[deletedIndex] ||
            updatedSprints[deletedIndex - 1] ||
            updatedSprints[0]

          setFilters((prev) => ({
            ...prev,
            sprint: nextSprint._id,
          }))
        } catch (error) {
          console.error('DELETE SPRINT ERROR:', error)
        }
      },
    })
  }

  const handleCreateIssue = () => {
    if (sprints.length === 0) {
      setShowError(true)
      return
    }

    setShowIssueCard(true)
  }

  const close = () => {
    setShowIssueCard(false)
    redirect({ to: '/' })
  }

  const formatDate = (date: string) => {
    if (!date) return ''

    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div style={{ padding: 'clamp(1rem, 2vw, 2rem)' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'center',
          }}
        >
          <Select
            value={filters.sprint || undefined}
            placeholder="Select Sprint"
            allowClear
            style={{
              width: 190,
            }}
            options={sprints.map((sprint) => ({
              value: sprint._id,
              label: sprint.name,
            }))}
            onChange={(value) => {
              setFilters((prev) => ({
                ...prev,
                sprint: value || '',
              }))
            }}
          />

          {selectedSprint && (
            <Typography.Text
              type="secondary"
              style={{
                fontSize: 14,
              }}
            >
              {formatDate(selectedSprint.startDate)} -{' '}
              {formatDate(selectedSprint.enddate)}
            </Typography.Text>
          )}

          {role === 'admin' && (
            <>
              <Button
                type="default"
                icon={<PlusOutlined />}
                onClick={() => setShowCreateSprint(true)}
              >
                New Sprint
              </Button>

              <Button
                danger
                icon={<DeleteOutlined />}
                disabled={!filters.sprint}
                onClick={handleDeleteSprint}
              >
                Delete Sprint
              </Button>
            </>
          )}
        </div>

        <Space size={20} align="center">
          <Popover
            trigger="click"
            content={
              <div
                style={{
                  width: 220,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <Select
                  placeholder="Epic"
                  allowClear
                  value={filters.epic || undefined}
                  options={[
                    {
                      value: 'Ticket Experience',
                      label: 'Ticket Experience',
                    },
                    {
                      value: 'Board & Cards',
                      label: 'Board & Cards',
                    },
                    {
                      value: 'Auth & Access',
                      label: 'Auth & Access',
                    },
                  ]}
                  onChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      epic: value || '',
                    }))
                  }
                />

                <Select
                  placeholder="Priority"
                  allowClear
                  value={filters.priority || undefined}
                  options={[
                    {
                      value: 'Low',
                      label: 'Low',
                    },
                    {
                      value: 'Medium',
                      label: 'Medium',
                    },
                    {
                      value: 'High',
                      label: 'High',
                    },
                  ]}
                  onChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      priority: value || '',
                    }))
                  }
                />

                <Select
                  placeholder="Type"
                  allowClear
                  value={filters.type || undefined}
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
                  onChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      type: value || '',
                    }))
                  }
                />

                <Button
                  onClick={() =>
                    setFilters({
                      epic: '',
                      priority: '',
                      type: '',
                      sprint: '',
                    })
                  }
                >
                  Clear Filters
                </Button>
              </div>
            }
          >
            <Typography.Text
              style={{
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Filter
            </Typography.Text>
          </Popover>

          <Button
            type="primary"
            shape="round"
            icon={<PlusOutlined />}
            onClick={handleCreateIssue}
          >
            Create issue
          </Button>
        </Space>
      </div>

      {showIssueCard && (
        <IssueCard
          onClose={close}
          onCreated={onCreated}
        />
      )}

      {showError && (
        <ErrorMessage
          onClose={() => setShowError(false)}
          heading="No Sprint Available"
          description="Please create a sprint before creating an issue."
        />
      )}

      <CreateSprint
        open={showCreateSprint}
        onClose={() => setShowCreateSprint(false)}
        onCreated={async (newSprint) => {
          setSprints((prev) => [
            ...prev,
            newSprint,
          ])

          setFilters((prev) => ({
            ...prev,
            sprint: newSprint._id,
          }))
        }}
      />
    </div>
  )
}

export default Headings