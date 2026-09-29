import { Card, Typography } from 'antd'

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const { Title } = Typography

interface StatusChartProps {
  data: {
    status: string
    count: number
  }[]
}

const STATUS_COLORS: Record<
  string,
  string
> = {
  'To Do': '#1677ff',
  'In Progress': '#fa8c16',
  'In Review': '#722ed1',
  Done: '#52c41a',
}

const StatusChart = ({
  data,
}: StatusChartProps) => {
  return (
    <Card
      bordered={false}
      style={{
        height: '100%',
      }}
    >
      <Title
        level={4}
        style={{
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        Ticket Status Breakdown
      </Title>

      <ResponsiveContainer
        width="100%"
        height={330}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="48%"
            outerRadius={105}
            innerRadius={55}
            paddingAngle={3}
            label={({
              status,
              percent,
            }) =>
              `${status} ${(
                (percent ?? 0) * 100
              ).toFixed(0)}%`
            }
          >
            {data.map((entry) => (
              <Cell
                key={entry.status}
                fill={
                  STATUS_COLORS[
                    entry.status
                  ] || '#999'
                }
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend
            verticalAlign="bottom"
            height={36}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}

export default StatusChart