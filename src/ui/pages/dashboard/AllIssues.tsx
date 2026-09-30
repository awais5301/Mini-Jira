import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  Avatar,
  Card,
  Empty,
  Flex,
  Table,
  Tag,
  Typography,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { getIssues } from '../../api/issue.api'
import type { Issue } from '../../types/issue'
import type { Sprint } from '../../types/sprint'

const { Text } = Typography

const statusColors: Record<Issue['status'], string> = {
  'To Do': 'blue',
  'In Progress': 'orange',
  'In Review': 'purple',
  Done: 'green',
}

const typeColors: Record<Issue['type'], string> = {
  Task: 'blue',
  Story: 'green',
  Bug: 'red',
}

const priorityColors: Record<Issue['priority'], string> = {
  Low: 'green',
  Medium: 'orange',
  High: 'red',
}

const sprintColors: Record<
  NonNullable<Sprint['status']>,
  string
> = {
  Active: 'green',
  Completed: 'blue',
  Planned: 'gold',
}

const AllIssues = () => {
  const navigate = useNavigate()
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadIssues = async () => {
      try {
        const response = await getIssues()
        setIssues(
          Array.isArray(response)
            ? response
            : response?.data || [],
        )
      } catch (error) {
        console.error('Unable to fetch issues:', error)
      } finally {
        setLoading(false)
      }
    }

    loadIssues()
  }, [])

  const openTicket = (id: string) => {
    navigate({
      to: '/ticketdetails/$id',
      params: { id },
    })
  }

  const getAvatarSource = (avatar?: string) => {
    if (!avatar) return undefined

    if (
      avatar.startsWith('http://') ||
      avatar.startsWith('https://') ||
      avatar.startsWith('data:image/')
    ) {
      return avatar
    }

    if (avatar.startsWith('/')) {
      return `http://localhost:3000${avatar}`
    }

    if (avatar.startsWith('uploads/')) {
      return `http://localhost:3000/${avatar}`
    }

    return avatar
  }

  const getStatusIcon = (status: Issue['status']) => {
    switch (status) {
      case 'Done':
        return <CheckCircleOutlined />
      case 'In Progress':
        return <ClockCircleOutlined />
      case 'In Review':
        return <ExclamationCircleOutlined />
      default:
        return <FileTextOutlined />
    }
  }

  const columns: ColumnsType<Issue> = [
    {
      title: 'Issue',
      dataIndex: 'key',
      width: 115,
      render: (key, record) => (
        <Typography.Link
          onClick={(e) => {
            e.stopPropagation()
            openTicket(record._id)
          }}
          style={{ fontWeight: 600, fontSize: 13 }}
        >
          {key}
        </Typography.Link>
      ),
    },
    {
      title: 'Title',
      dataIndex: 'title',
      width: 300,
      ellipsis: true,
      render: (title, record) => (
        <Typography.Link
          onClick={(e) => {
            e.stopPropagation()
            openTicket(record._id)
          }}
          style={{
            color: '#262626',
            fontWeight: 500,
            fontSize: 13,
          }}
        >
          {title}
        </Typography.Link>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      width: 110,
      render: (type: Issue['type']) => (
        <Tag
          color={typeColors[type]}
          style={{
            margin: 0,
            borderRadius: 5,
            fontSize: 11,
            padding: '2px 8px',
          }}
        >
          {type}
        </Tag>
      ),
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      width: 110,
      render: (priority: Issue['priority']) => (
        <Tag
          color={priorityColors[priority]}
          style={{
            margin: 0,
            borderRadius: 5,
            fontSize: 11,
            padding: '2px 8px',
          }}
        >
          {priority}
        </Tag>
      ),
    },
    {
      title: 'Assignee',
      dataIndex: 'assignee',
      width: 190,
      render: (assignee: Issue['assignee']) => {
        const user =
          typeof assignee === 'object' ? assignee : null

        return user ? (
          <Flex align="center" gap={8}>
            <Avatar
              size={30}
              src={getAvatarSource(user.Avatar)}
              icon={<UserOutlined />}
              style={{ flexShrink: 0 }}
            >
              {user.Username?.charAt(0).toUpperCase()}
            </Avatar>

            <Text
              ellipsis
              style={{ maxWidth: 130, fontSize: 13 }}
            >
              {user.Username}
            </Text>
          </Flex>
        ) : (
          <Flex align="center" gap={7}>
            <Avatar
              size={30}
              icon={<UserOutlined />}
              style={{
                background: '#f5f5f5',
                color: '#8c8c8c',
              }}
            />

            <Text type="secondary" style={{ fontSize: 12 }}>
              Unassigned
            </Text>
          </Flex>
        )
      },
    },
    {
      title: 'Sprint',
      dataIndex: 'sprint',
      width: 150,
      render: (sprint: Issue['sprint']) => {
        const currentSprint =
          typeof sprint === 'object' ? sprint : null

        return currentSprint ? (
          <Tag
            color={
              sprintColors[
                currentSprint.status || 'Planned'
              ]
            }
            style={{
              margin: 0,
              borderRadius: 5,
              fontSize: 11,
              padding: '2px 8px',
              maxWidth: 130,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {currentSprint.name}
          </Tag>
        ) : (
          <Text type="secondary" style={{ fontSize: 12 }}>
            No Sprint
          </Text>
        )
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 150,
      render: (status: Issue['status']) => (
        <Tag
          color={statusColors[status]}
          icon={getStatusIcon(status)}
          style={{
            margin: 0,
            borderRadius: 5,
            fontSize: 11,
            padding: '2px 8px',
          }}
        >
          {status}
        </Tag>
      ),
    },
  ]

  return (
    <div
      style={{
        padding: '20px 24px',
        minHeight: '100vh',
        background: '#f7f8fa',
      }}
    >
      <Card
        bordered={false}
        style={{
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow:
            '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03)',
        }}
        styles={{ body: { padding: 0 } }}
      >
        <div
          style={{
            padding: '20px 24px',
            background: '#fff',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <Flex
            justify="space-between"
            align="center"
            gap={16}
          >
            <Flex align="center" gap={12}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 9,
                  background: '#f0f5ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1677ff',
                }}
              >
                <FileTextOutlined style={{ fontSize: 19 }} />
              </div>

              <div>
                <Text
                  strong
                  style={{
                    display: 'block',
                    fontSize: 18,
                    lineHeight: 1.4,
                  }}
                >
                  All Issues
                </Text>

                <Text type="secondary" style={{ fontSize: 12 }}>
                  View and manage all project issues
                </Text>
              </div>
            </Flex>

            <div style={{ textAlign: 'right' }}>
              <Text
                strong
                style={{
                  display: 'block',
                  fontSize: 18,
                  lineHeight: 1.3,
                }}
              >
                {issues.length}
              </Text>

              <Text type="secondary" style={{ fontSize: 11 }}>
                Total Issues
              </Text>
            </div>
          </Flex>
        </div>

        <div style={{ padding: '0 8px 8px' }}>
          {issues.length === 0 && !loading ? (
            <div
              style={{
                minHeight: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No issues found"
              />
            </div>
          ) : (
            <Table
              rowKey="_id"
              columns={columns}
              dataSource={issues}
              loading={loading}
              size="middle"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50'],
                showTotal: (total) =>
                  `Total ${total} issues`,
              }}
              scroll={{ x: 1150 }}
              rowClassName={() => 'issue-table-row'}
              onRow={(record) => ({
                onClick: () => openTicket(record._id),
                style: { cursor: 'pointer' },
              })}
            />
          )}
        </div>
      </Card>
    </div>
  )
}

export default AllIssues