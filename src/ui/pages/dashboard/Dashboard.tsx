import { useEffect, useMemo, useState } from 'react'

import { useNavigate } from '@tanstack/react-router'

import {
  Avatar,
  Card,
  Col,
  Empty,
  Flex,
  Row,
  Select,
  Table,
  Tag,
  Typography,
} from 'antd'

import type { ColumnsType } from 'antd/es/table'

import DashboardCard from './components/DashboardCard'
import DashboardChart from './components/DashboardChart'
import StatusChart from './components/charts/StatueChart'
import SprintBurndownChart from './components/charts/SprintBurnDownChart'
import ProjectTimeline from './components/charts/SprintTimeline.graph'

import { getIssues } from '../../api/issue.api'

const { Title, Text } = Typography

interface Assignee {
  _id: string
  Username: string
  Email?: string
  role?: string
  Avatar?: string
}

interface Sprint {
  _id: string
  name: string
  startDate?: string
  enddate?: string | null
  status?: 'Planned' | 'Active' | 'Completed'
}

interface Issue {
  _id: string
  key: string
  title: string
  description?: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  type: 'Task' | 'Story' | 'Bug'
  storyPoints?: number
  priority: 'Low' | 'Medium' | 'High'
  assignee: Assignee | null
  sprint: Sprint | null
  startDate?: string
  endDate?: string | null
}

const Dashboard = () => {
  const navigate = useNavigate()

  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)


  const [sprintFilter, setSprintFilter] =
    useState('all')

  const [statusFilter, setStatusFilter] =
    useState('all')

  const [priorityFilter, setPriorityFilter] =
    useState('all')

  const [typeFilter, setTypeFilter] =
    useState('all')


  const [selectedSprint, setSelectedSprint] =
    useState('')

  const openTicket = (id: string) => {
    navigate({
      to: '/ticketdetails/$id',
      params: {
        id,
      },
    })
  }


  const fetchData = async (
    showLoader = false,
  ) => {
    try {
      if (showLoader) {
        setLoading(true)
      }

      const response = await getIssues()

      const data = Array.isArray(response)
        ? response
        : response?.data || []

      setIssues(data)
    } catch (error) {
      console.error(
        'Unable to fetch dashboard issues:',
        error,
      )
    } finally {
      if (showLoader) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    fetchData(true)

    const interval = setInterval(() => {
      fetchData(false)
    }, 5000)

    return () => {
      clearInterval(interval)
    }
  }, [])


  const sprints = useMemo(() => {
    const sprintMap = new Map<
      string,
      Sprint
    >()

    issues.forEach((issue) => {
      if (!issue.sprint) return

      const id = String(issue.sprint._id)

      sprintMap.set(id, {
        ...issue.sprint,
        _id: id,
      })
    })

    return Array.from(
      sprintMap.values(),
    ).sort((a, b) =>
      a.name.localeCompare(
        b.name,
        undefined,
        {
          numeric: true,
        },
      ),
    )
  }, [issues])

  useEffect(() => {
    if (!sprints.length) return

    const selectedExists = sprints.some(
      (sprint) =>
        String(sprint._id) ===
        String(selectedSprint),
    )

    if (selectedExists) return

    const activeSprint = sprints.find(
      (sprint) =>
        sprint.status === 'Active',
    )

    setSelectedSprint(
      String(
        activeSprint?._id ||
          sprints[0]._id,
      ),
    )
  }, [sprints, selectedSprint])


  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const sprintMatch =
        sprintFilter === 'all' ||
        String(issue.sprint?._id) ===
          String(sprintFilter)

      const statusMatch =
        statusFilter === 'all' ||
        issue.status === statusFilter

      const priorityMatch =
        priorityFilter === 'all' ||
        issue.priority === priorityFilter

      const typeMatch =
        typeFilter === 'all' ||
        issue.type === typeFilter

      return (
        sprintMatch &&
        statusMatch &&
        priorityMatch &&
        typeMatch
      )
    })
  }, [
    issues,
    sprintFilter,
    statusFilter,
    priorityFilter,
    typeFilter,
  ])

  const currentSprint = useMemo(() => {
    return (
      sprints.find(
        (sprint) =>
          String(sprint._id) ===
          String(selectedSprint),
      ) || null
    )
  }, [sprints, selectedSprint])


  const timelineIssues = useMemo(() => {
    if (!currentSprint) return []

    return issues.filter(
      (issue) =>
        issue.sprint &&
        String(issue.sprint._id) ===
          String(currentSprint._id),
    )
  }, [issues, currentSprint])


  const statusData = useMemo(() => {
    const statuses: Issue['status'][] = [
      'To Do',
      'In Progress',
      'In Review',
      'Done',
    ]

    return statuses.map((status) => ({
      status,
      count: filteredIssues.filter(
        (issue) =>
          issue.status === status,
      ).length,
    }))
  }, [filteredIssues])


  const sprintTaskData = useMemo(() => {
    return sprints.map((sprint) => ({
      sprint: sprint.name,
      count: filteredIssues.filter(
        (issue) =>
          String(
            issue.sprint?._id,
          ) === String(sprint._id),
      ).length,
    }))
  }, [sprints, filteredIssues])


  const totalTasks =
    filteredIssues.length

  const todoTasks =
    filteredIssues.filter(
      (issue) =>
        issue.status === 'To Do',
    ).length

  const inProgressTasks =
    filteredIssues.filter(
      (issue) =>
        issue.status === 'In Progress',
    ).length

  const completedTasks =
    filteredIssues.filter(
      (issue) =>
        issue.status === 'Done',
    ).length


  const getStatusColor = (
    status: Issue['status'],
  ) => {
    const colors = {
      'To Do': 'blue',
      'In Progress': 'orange',
      'In Review': 'purple',
      Done: 'green',
    }

    return colors[status]
  }

  const getTypeColor = (
    type: Issue['type'],
  ) => {
    const colors = {
      Task: 'blue',
      Story: 'green',
      Bug: 'red',
    }

    return colors[type]
  }

  const getPriorityColor = (
    priority: Issue['priority'],
  ) => {
    const colors = {
      Low: 'green',
      Medium: 'orange',
      High: 'red',
    }

    return colors[priority]
  }

  const getSprintColor = (
    sprint: Sprint | null,
  ) => {
    if (!sprint) return 'default'

    const colors = {
      Active: 'green',
      Completed: 'blue',
      Planned: 'gold',
    }

    return colors[sprint.status || 'Planned']
  }


  const getAvatarSource = (
    avatar?: string,
  ) => {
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


  const columns: ColumnsType<Issue> = [
    {
      title: 'Issue',
      dataIndex: 'key',
      key: 'key',
      width: 130,

      render: (
        key: string,
        record,
      ) => (
        <Typography.Link
          onClick={(event) => {
            event.stopPropagation()
            openTicket(record._id)
          }}
          style={{
            fontWeight: 600,
          }}
        >
          {key}
        </Typography.Link>
      ),
    },

    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: 280,
      ellipsis: true,

      render: (
        title: string,
        record,
      ) => (
        <Typography.Link
          onClick={(event) => {
            event.stopPropagation()
            openTicket(record._id)
          }}
        >
          {title}
        </Typography.Link>
      ),
    },

    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',

      render: (
        type: Issue['type'],
      ) => (
        <Tag color={getTypeColor(type)}>
          {type}
        </Tag>
      ),
    },

    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',

      render: (
        priority: Issue['priority'],
      ) => (
        <Tag
          color={getPriorityColor(
            priority,
          )}
        >
          {priority}
        </Tag>
      ),
    },

    {
      title: 'Assignee',
      dataIndex: 'assignee',
      key: 'assignee',

      render: (
        assignee: Assignee | null,
      ) => {
        if (!assignee) {
          return (
            <Text type="secondary">
              Unassigned
            </Text>
          )
        }

        const avatar =
          getAvatarSource(
            assignee.Avatar,
          )

        return (
          <Flex
            align="center"
            gap={8}
          >
            <Avatar
              size={32}
              src={avatar}
            >
              {assignee.Username
                ?.charAt(0)
                .toUpperCase()}
            </Avatar>

            <Text>
              {assignee.Username}
            </Text>
          </Flex>
        )
      },
    },

    {
      title: 'Sprint',
      dataIndex: 'sprint',
      key: 'sprint',

      render: (
        sprint: Sprint | null,
      ) =>
        sprint ? (
          <Tag
            color={getSprintColor(
              sprint,
            )}
          >
            {sprint.name}
          </Tag>
        ) : (
          <Text type="secondary">
            No Sprint
          </Text>
        ),
    },

    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',

      render: (
        status: Issue['status'],
      ) => (
        <Tag
          color={getStatusColor(status)}
        >
          {status}
        </Tag>
      ),
    },
  ]

  return (
    <div
      style={{
        padding: 24,
      }}
    >


      <Flex
        justify="space-between"
        align="center"
        style={{
          marginBottom: 24,
        }}
      >
        <div>
          <Title
            level={3}
            style={{
              margin: 0,
            }}
          >
            Dashboard
          </Title>

          <Text type="secondary">
            Overview of your project tasks
          </Text>
        </div>
      </Flex>



      <Card
        bordered={false}
        style={{
          marginBottom: 24,
        }}
      >
        <Flex
          wrap
          gap={12}
          align="center"
        >
          <Select
            value={sprintFilter}
            onChange={setSprintFilter}
            style={{
              width: 180,
            }}
            options={[
              {
                label: 'All Sprints',
                value: 'all',
              },

              ...sprints.map(
                (sprint) => ({
                  label: sprint.name,
                  value: String(
                    sprint._id,
                  ),
                }),
              ),
            ]}
          />

          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{
              width: 180,
            }}
            options={[
              {
                label: 'All Status',
                value: 'all',
              },
              {
                label: 'To Do',
                value: 'To Do',
              },
              {
                label: 'In Progress',
                value: 'In Progress',
              },
              {
                label: 'In Review',
                value: 'In Review',
              },
              {
                label: 'Done',
                value: 'Done',
              },
            ]}
          />

          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{
              width: 180,
            }}
            options={[
              {
                label: 'All Priorities',
                value: 'all',
              },
              {
                label: 'Low',
                value: 'Low',
              },
              {
                label: 'Medium',
                value: 'Medium',
              },
              {
                label: 'High',
                value: 'High',
              },
            ]}
          />

          <Select
            value={typeFilter}
            onChange={setTypeFilter}
            style={{
              width: 180,
            }}
            options={[
              {
                label: 'All Types',
                value: 'all',
              },
              {
                label: 'Task',
                value: 'Task',
              },
              {
                label: 'Story',
                value: 'Story',
              },
              {
                label: 'Bug',
                value: 'Bug',
              },
            ]}
          />
        </Flex>
      </Card>



      <Row gutter={[16, 16]}>
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="Total Tasks"
            value={totalTasks}
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="To Do"
            value={todoTasks}
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="In Progress"
            value={inProgressTasks}
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="Completed"
            value={completedTasks}
          />
        </Col>
      </Row>



      <Row
        gutter={[16, 16]}
        style={{
          marginTop: 16,
        }}
      >
        <Col
          xs={24}
          lg={12}
        >
          <StatusChart
            data={statusData}
          />
        </Col>

        <Col
          xs={24}
          lg={12}
        >
          <DashboardChart
            title="Tasks by Sprint"
            description="Task distribution across sprints"
            data={sprintTaskData}
            xKey="sprint"
            dataKey="count"
            valueLabel="Tasks"
            type="bar"
          />
        </Col>
      </Row>



      <div
        style={{
          marginTop: 16,
        }}
      >
        <SprintBurndownChart
          issues={issues}
          sprints={sprints}
          selectedSprint={
            selectedSprint
          }
          onSprintChange={
            setSelectedSprint
          }
        />
      </div>



      <div
        style={{
          marginTop: 16,
        }}
      >
        <ProjectTimeline
          loading={loading}
          sprint={currentSprint}
          issues={timelineIssues}
          sprintOptions={sprints}
          selectedSprint={
            selectedSprint
          }
          onSprintChange={
            setSelectedSprint
          }
        />
      </div>



      <Card
        bordered={false}
        style={{
          marginTop: 16,
        }}
        title={
          <Flex
            justify="space-between"
            align="center"
          >
            <Text strong>
              All Issues
            </Text>

            <Text type="secondary">
              {filteredIssues.length}{' '}
              issues
            </Text>
          </Flex>
        }
      >
        {filteredIssues.length ===
        0 ? (
          <div
            style={{
              minHeight: 250,
              display: 'flex',
              alignItems: 'center',
              justifyContent:
                'center',
            }}
          >
            <Empty
              description="No issues found"
            />
          </div>
        ) : (
          <Table
            rowKey="_id"
            columns={columns}
            dataSource={filteredIssues}
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) =>
                `Total ${total} issues`,
            }}
            scroll={{
              x: 1100,
            }}
            onRow={(record) => ({
              onClick: () =>
                openTicket(
                  record._id,
                ),

              style: {
                cursor: 'pointer',
              },
            })}
          />
        )}
      </Card>
    </div>
  )
}

export default Dashboard