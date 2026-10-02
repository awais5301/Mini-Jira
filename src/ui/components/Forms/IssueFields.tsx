import {
  Button,
  Input,
  Select,
  Space,
  Typography,
} from 'antd'

import type { Sprint } from '../../types/sprint'
import type { Project } from '../../types/common'

import type {
  IssuePriority,
  IssueStatus as IssueStatusType,
  IssueType as IssueTypeType,
} from '../../types/common'

import { ISSUE_STATUSES } from '../../utils/issueStatus'

import {
  EPIC_OPTIONS,
  PRIORITY_OPTIONS,
  TYPE_OPTIONS,
} from '../../utils/issueOptions'

const { Text } = Typography
const { TextArea } = Input

export type IssueType = IssueTypeType
export type Priority = IssuePriority
export type IssueStatus = IssueStatusType

const statusStyles: Record<
  IssueStatus,
  {
    border: string
    background: string
    dot: string
  }
> = {
  'To Do': {
    border: '#9ca3af',
    background: '#f3f4f6',
    dot: '#9ca3af',
  },

  'In Progress': {
    border: '#facc15',
    background: '#fefce8',
    dot: '#eab308',
  },

  'In Review': {
    border: '#60a5fa',
    background: '#eff6ff',
    dot: '#3b82f6',
  },

  Done: {
    border: '#4ade80',
    background: '#f0fdf4',
    dot: '#22c55e',
  },
}

const priorityStyles: Record<
  Priority,
  {
    border: string
    background: string
    dot: string
  }
> = {
  Low: {
    border: '#4ade80',
    background: '#f0fdf4',
    dot: '#22c55e',
  },

  Medium: {
    border: '#facc15',
    background: '#fefce8',
    dot: '#eab308',
  },

  High: {
    border: '#f87171',
    background: '#fef2f2',
    dot: '#ef4444',
  },
}

interface IssueFieldsProps {
  title: string
  onTitleChange: (title: string) => void

  description: string
  onDescriptionChange: (description: string) => void

  type: IssueType
  onTypeChange: (type: IssueType) => void

  storyPoints: number
  onStoryPointsChange: (storyPoints: number) => void

  status: IssueStatus | null
  onStatusChange: (status: IssueStatus) => void

  priority: Priority
  onPriorityChange: (priority: Priority) => void

  assignee: string | null
  onAssigneeChange: (assignee: string | null) => void

  assigneeOptions: {
    label: string | undefined
    value: string
  }[]

  epic: string
  onEpicChange: (epic: string) => void

  project: string | null
  onProjectChange: (project: string | null) => void
  projects: Project[]

  sprint: string | null
  onSprintChange: (sprint: string | null) => void
  sprints: Sprint[]
}

const IssueFields = ({
  title,
  onTitleChange,

  description,
  onDescriptionChange,

  type,
  onTypeChange,

  storyPoints,
  onStoryPointsChange,

  status,
  onStatusChange,

  priority,
  onPriorityChange,

  assignee,
  onAssigneeChange,
  assigneeOptions,

  epic,
  onEpicChange,

  project,
  onProjectChange,
  projects,

  sprint,
  onSprintChange,
  sprints,
}: IssueFieldsProps) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: '20px 24px',
    }}
  >
    {/* Summary */}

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
          onTitleChange(e.target.value)
        }
        placeholder="e.g. Add pagination to board cards"
      />
    </div>

    {/* Description */}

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
          onDescriptionChange(e.target.value)
        }
        autoSize={{
          minRows: 5,
          maxRows: 8,
        }}
        placeholder="Add more detail — steps to reproduce, acceptance criteria, links..."
      />
    </div>

    {/* Type + Story Points */}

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
          onChange={onTypeChange}
          style={{
            width: '100%',
          }}
          options={[...TYPE_OPTIONS]}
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
          onChange={onStoryPointsChange}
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

    {/* Status */}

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
        {ISSUE_STATUSES.map(
          (issueStatus) => {
            const style =
              statusStyles[issueStatus]

            const selected =
              status === issueStatus

            return (
              <Button
                key={issueStatus}
                type="default"
                onClick={() =>
                  onStatusChange(
                    issueStatus,
                  )
                }
                style={{
                  borderColor: selected
                    ? style.border
                    : '#d9d9d9',

                  backgroundColor: selected
                    ? style.background
                    : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      style.dot,
                  }}
                />

                {issueStatus}
              </Button>
            )
          },
        )}
      </Space>
    </div>

    {/* Priority */}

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
        {PRIORITY_OPTIONS.map(
          ({ value, label }) => {
            const style =
              priorityStyles[value]

            const selected =
              priority === value

            return (
              <Button
                key={value}
                type="default"
                onClick={() =>
                  onPriorityChange(
                    value,
                  )
                }
                style={{
                  borderColor: selected
                    ? style.border
                    : '#d9d9d9',

                  backgroundColor: selected
                    ? style.background
                    : '#fff',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor:
                      style.dot,
                  }}
                />

                {label}
              </Button>
            )
          },
        )}
      </Space>
    </div>

    {/* Assignee + Epic */}

    <div
      style={{
        display: 'grid',
        gridTemplateColumns:
          'repeat(2, minmax(0, 1fr))',
        gap: 16,
      }}
    >
      {/* Assignee */}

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
            onAssigneeChange(
              value === 'unassigned'
                ? null
                : value,
            )
          }}
          style={{
            width: '100%',
          }}
          options={assigneeOptions}
        />
      </div>

      {/* Epic */}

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
          onChange={onEpicChange}
          style={{
            width: '100%',
          }}
          options={[...EPIC_OPTIONS]}
        />
      </div>
    </div>

    {/* Project */}

    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <Text strong>
        Project
      </Text>

      <Select
        showSearch
        allowClear
        placeholder="Select project"
        value={project ?? undefined}
        onChange={(value) => {
          onProjectChange(
            value ?? null,
          )
        }}
        optionFilterProp="label"
        style={{
          width: '100%',
        }}
        options={projects.map(
          (item) => ({
            value: String(
              item._id,
            ),
            label: item.Tittle,
          }),
        )}
      />
    </div>

    {/* Sprint */}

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
        showSearch
        placeholder={
          project
            ? 'Select sprint'
            : 'Select a project first'
        }
        value={
          sprint ?? undefined
        }
        onChange={(value) =>
          onSprintChange(
            value ?? null,
          )
        }
        optionFilterProp="label"
        disabled={!project}
        style={{
          width: '100%',
        }}
        options={sprints.map(
          (item) => ({
            value: String(
              item._id,
            ),
            label: item.name,
          }),
        )}
      />
    </div>
  </div>
)

export default IssueFields