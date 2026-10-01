import {
  Button,
  Input,
  Select,
  Space,
  Typography,
} from 'antd'

import type { Sprint } from '../../types/sprint'

const { Text } = Typography
const { TextArea } = Input

export type IssueType = 'Task' | 'Story' | 'Bug'
export type Priority = 'Low' | 'Medium' | 'High'
export type IssueStatus = 'To Do' | 'In Progress' | 'In Review' | 'Done'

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
  assigneeOptions: { label: string | undefined; value: string }[]
  epic: string
  onEpicChange: (epic: string) => void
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
        onChange={(e) => onTitleChange(e.target.value)}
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
        onChange={(e) => onDescriptionChange(e.target.value)}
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
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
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
          onClick={() => onStatusChange('To Do')}
          style={{
            borderColor: status === 'To Do' ? '#9ca3af' : '#d9d9d9',
            backgroundColor: status === 'To Do' ? '#f3f4f6' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#9ca3af',
            }}
          />
          To Do
        </Button>

        <Button
          type="default"
          onClick={() => onStatusChange('In Progress')}
          style={{
            borderColor: status === 'In Progress' ? '#facc15' : '#d9d9d9',
            backgroundColor: status === 'In Progress' ? '#fefce8' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#eab308',
            }}
          />
          In Progress
        </Button>

        <Button
          type="default"
          onClick={() => onStatusChange('In Review')}
          style={{
            borderColor: status === 'In Review' ? '#60a5fa' : '#d9d9d9',
            backgroundColor: status === 'In Review' ? '#eff6ff' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#3b82f6',
            }}
          />
          In Review
        </Button>

        <Button
          type="default"
          onClick={() => onStatusChange('Done')}
          style={{
            borderColor: status === 'Done' ? '#4ade80' : '#d9d9d9',
            backgroundColor: status === 'Done' ? '#f0fdf4' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#22c55e',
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
          onClick={() => onPriorityChange('Low')}
          style={{
            borderColor: priority === 'Low' ? '#4ade80' : '#d9d9d9',
            backgroundColor: priority === 'Low' ? '#f0fdf4' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#22c55e',
            }}
          />
          Low
        </Button>

        <Button
          type="default"
          onClick={() => onPriorityChange('Medium')}
          style={{
            borderColor: priority === 'Medium' ? '#facc15' : '#d9d9d9',
            backgroundColor: priority === 'Medium' ? '#fefce8' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#eab308',
            }}
          />
          Medium
        </Button>

        <Button
          type="default"
          onClick={() => onPriorityChange('High')}
          style={{
            borderColor: priority === 'High' ? '#f87171' : '#d9d9d9',
            backgroundColor: priority === 'High' ? '#fef2f2' : '#fff',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#ef4444',
            }}
          />
          High
        </Button>
      </Space>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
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
          value={assignee ?? 'unassigned'}
          onChange={(value) => {
            onAssigneeChange(value === 'unassigned' ? null : value)
          }}
          style={{
            width: '100%',
          }}
          options={assigneeOptions}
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
          onChange={onEpicChange}
          style={{
            width: '100%',
          }}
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
        value={sprint ?? undefined}
        onChange={(value) => onSprintChange(value ?? null)}
        style={{
          width: '100%',
        }}
        options={sprints.map((item) => ({
          value: item._id,
          label: item.name,
        }))}
      />
    </div>
  </div>
)

export default IssueFields