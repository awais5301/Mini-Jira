import { Card, Typography } from 'antd'
import { BarChartOutlined } from '@ant-design/icons'

const { Text } = Typography

interface DashboardCardProps {
  title: string
  value: number
}

const DashboardCard = ({ title, value }: DashboardCardProps) => {
  return (
    <Card
      bordered={false}
      className="shadow-sm"
      styles={{
        body: {
          padding: '20px',
        },
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <Text
            type="secondary"
            className="text-sm font-medium"
          >
            {title}
          </Text>

          <div className="mt-2">
            <span className="text-3xl font-semibold text-gray-800">
              {value}
            </span>
          </div>
        </div>

        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
          <BarChartOutlined className="text-blue-500 text-lg" />
        </div>
      </div>
    </Card>
  )
}

export default DashboardCard