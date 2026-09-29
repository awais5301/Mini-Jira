import { Card, Empty, Select, Typography } from 'antd'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const { Title, Text } = Typography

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
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  storyPoints?: number
  startDate?: string
  endDate?: string | null
  sprint: Sprint | null
}

interface SprintBurndownChartProps {
  issues: Issue[]
  sprints: Sprint[]
  selectedSprint: string
  onSprintChange: (value: string) => void
}

interface BurndownData {
  date: string
  remaining: number
  completed: number
  ideal: number
}

const getDateOnly = (date: Date) => {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  )
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

const SprintBurndownChart = ({
  issues,
  sprints,
  selectedSprint,
  onSprintChange,
}: SprintBurndownChartProps) => {
  const sprint = sprints.find(
    (item) =>
      String(item._id) ===
      String(selectedSprint),
  )

  if (!sprint) {
    return (
      <Card bordered={false}>
        <Title level={4}>
          Sprint Burndown
        </Title>

        <Empty description="No sprint selected" />
      </Card>
    )
  }

  const sprintIssues = issues.filter(
    (issue) =>
      issue.sprint &&
      String(issue.sprint._id) ===
        String(sprint._id),
  )

  const sprintStart = sprint.startDate
    ? getDateOnly(new Date(sprint.startDate))
    : null

  const sprintEnd = sprint.enddate
    ? getDateOnly(new Date(sprint.enddate))
    : null

  if (!sprintStart || !sprintEnd) {
    return (
      <Card bordered={false}>
        <Title level={4}>
          Sprint Burndown
        </Title>

        <Empty description="Sprint dates are not available" />
      </Card>
    )
  }

  const totalStoryPoints =
    sprintIssues.reduce(
      (total, issue) =>
        total + (issue.storyPoints || 0),
      0,
    )

  const totalDays =
    Math.max(
      1,
      Math.floor(
        (sprintEnd.getTime() -
          sprintStart.getTime()) /
          (1000 * 60 * 60 * 24),
      ),
    )

  const data: BurndownData[] = []

  for (
    let day = 0;
    day <= totalDays;
    day++
  ) {
    const currentDate = new Date(
      sprintStart,
    )

    currentDate.setDate(
      sprintStart.getDate() + day,
    )

    const completedPoints =
      sprintIssues.reduce(
        (total, issue) => {
          if (
            issue.status !== 'Done' ||
            !issue.endDate
          ) {
            return total
          }

          const endDate = getDateOnly(
            new Date(issue.endDate),
          )

          if (
            endDate.getTime() <=
            currentDate.getTime()
          ) {
            return (
              total +
              (issue.storyPoints || 0)
            )
          }

          return total
        },
        0,
      )

    const remainingPoints = Math.max(
      0,
      totalStoryPoints -
        completedPoints,
    )

    const idealRemaining = Math.max(
      0,
      totalStoryPoints -
        (totalStoryPoints * day) /
          totalDays,
    )

    data.push({
      date: formatDate(currentDate),
      remaining: remainingPoints,
      completed: completedPoints,
      ideal: Math.round(
        idealRemaining * 10,
      ) / 10,
    })
  }

  return (
    <Card
      bordered={false}
      style={{
        height: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent:
            'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 20,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <Title
            level={4}
            style={{
              margin: 0,
            }}
          >
            Sprint Burndown
          </Title>

          <Text type="secondary">
            Remaining vs completed story points
          </Text>
        </div>

        <Select
          value={selectedSprint}
          onChange={onSprintChange}
          style={{
            width: 180,
          }}
          options={sprints.map(
            (item) => ({
              label: item.name,
              value: String(item._id),
            }),
          )}
        />
      </div>

      {sprintIssues.length === 0 ? (
        <Empty description="No issues found in this sprint" />
      ) : totalStoryPoints === 0 ? (
        <Empty description="No story points available in this sprint" />
      ) : (
        <>
          <ResponsiveContainer
            width="100%"
            height={350}
          >
            <LineChart
              data={data}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="date"
              />

              <YAxis
                allowDecimals={false}
                domain={[
                  0,
                  totalStoryPoints,
                ]}
              />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="ideal"
                name="Ideal"
                stroke="#999"
                strokeDasharray="6 6"
                dot={false}
                strokeWidth={2}
              />

  =
              <Line
                type="monotone"
                dataKey="remaining"
                name="Remaining"
                stroke="#1677ff"
                strokeWidth={3}
                dot={{
                  r: 3,
                }}
              />

              <Line
                type="monotone"
                dataKey="completed"
                name="Completed"
                stroke="#52c41a"
                strokeWidth={2}
                dot={{
                  r: 3,
                }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div
            style={{
              display: 'flex',
              justifyContent:
                'space-around',
              marginTop: 12,
              textAlign: 'center',
            }}
          >
            <div>
              <Text type="secondary">
                Total Points
              </Text>

              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                }}
              >
                {totalStoryPoints}
              </div>
            </div>

            <div>
              <Text type="secondary">
                Completed
              </Text>

              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                }}
              >
                {data[data.length - 1]
                  ?.completed ?? 0}
              </div>
            </div>

            <div>
              <Text type="secondary">
                Remaining
              </Text>

              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                }}
              >
                {data[data.length - 1]
                  ?.remaining ?? 0}
              </div>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}

export default SprintBurndownChart