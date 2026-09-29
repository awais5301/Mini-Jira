import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

import {
  Card,
  Empty,
  Flex,
  Typography,
} from 'antd'

const { Title, Text } = Typography

interface DashboardChartProps {
  title: string
  description: string
  data: Record<string, string | number>[]
  xKey: string
  dataKey: string
  valueLabel?: string
  type?: 'bar' | 'pie' | 'timeline'
}

const DashboardChart = ({
  title,
  description,
  data,
  xKey,
  dataKey,
  valueLabel = 'Tasks',
  type = 'bar',
}: DashboardChartProps) => {
  const total = data.reduce(
    (sum, item) =>
      sum + Number(item[dataKey] || 0),
    0
  )

  return (
    <Card
      bordered={false}
      style={{
        boxShadow:
          '0 1px 2px rgba(0, 0, 0, 0.04)',
      }}
      styles={{
        body: {
          padding: 20,
        },
      }}
    >


      <Flex
        justify="space-between"
        align="flex-start"
        style={{
          marginBottom: 20,
        }}
      >
        <div>
          <Title
            level={5}
            style={{
              margin: 0,
              marginBottom: 4,
            }}
          >
            {title}
          </Title>

          <Text type="secondary">
            {description}
          </Text>
        </div>

        <div
          style={{
            textAlign: 'right',
          }}
        >
          <Text
            type="secondary"
            style={{
              display: 'block',
              fontSize: 12,
              marginBottom: 4,
            }}
          >
            Total
          </Text>

          <Title
            level={4}
            style={{
              margin: 0,
            }}
          >
            {total}
          </Title>
        </div>
      </Flex>



      {data.length === 0 ? (
        <div
          style={{
            height: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty description="No data available" />
        </div>
      ) : type === 'pie' ? (

        <div
          style={{
            width: '100%',
            height: 300,
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={data}
                dataKey={dataKey}
                nameKey={xKey}
                cx="50%"
                cy="50%"
                outerRadius={90}
                innerRadius={45}
                paddingAngle={2}
                label={({
                  name,
                  value,
                }) =>
                  `${name}: ${value}`
                }
              >
                {data.map(
                  (_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        [
                          '#1677ff',
                          '#52c41a',
                          '#faad14',
                          '#ff4d4f',
                        ][index % 4]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip
                formatter={(value) => [
                  `${value}`,
                  valueLabel,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : type === 'timeline' ? (

        <div
          style={{
            width: '100%',
            height: 300,
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart
              data={data}
              margin={{
                top: 25,
                right: 20,
                left: 0,
                bottom: 15,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey={xKey}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 12,
                }}
                interval={0}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                width={30}
              />

              <Tooltip
                formatter={(value) => [
                  `${value}`,
                  valueLabel,
                ]}
              />

              <Line
                type="monotone"
                dataKey={dataKey}
                stroke="#1677ff"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: '#1677ff',
                }}
                activeDot={{
                  r: 7,
                }}
              >
                <LabelList
                  dataKey={dataKey}
                  position="top"
                  fontSize={12}
                  fontWeight={600}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (

        <div
          style={{
            width: '100%',
            height: 300,
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={data}
              margin={{
                top: 25,
                right: 10,
                left: 0,
                bottom: 10,
              }}
              barCategoryGap="25%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey={xKey}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 12,
                }}
                interval={0}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                width={30}
              />

              <Tooltip
                cursor={{
                  fill: 'rgba(0, 0, 0, 0.04)',
                }}
                formatter={(value) => [
                  `${value}`,
                  valueLabel,
                ]}
              />

              <Bar
                dataKey={dataKey}
                fill="#1677ff"
                radius={[
                  6,
                  6,
                  0,
                  0,
                ]}
                maxBarSize={55}
              >
                <LabelList
                  dataKey={dataKey}
                  position="top"
                  fontSize={12}
                  fontWeight={600}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}

export default DashboardChart