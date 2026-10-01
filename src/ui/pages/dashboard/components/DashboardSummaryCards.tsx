import { Col, Row } from 'antd'

import DashboardCard from './DashboardCard'

interface DashboardSummaryCardsProps {
  counts: {
    total: number
    todo: number
    inProgress: number
    completed: number
  }
}

const DashboardSummaryCards = ({
  counts,
}: DashboardSummaryCardsProps) => (
  <Row
    gutter={[16, 16]}
    style={{
      marginBottom: 24,
    }}
  >
    <Col xs={24} sm={12} lg={6}>
      <DashboardCard title="Total Issues" value={counts.total} />
    </Col>
    <Col xs={24} sm={12} lg={6}>
      <DashboardCard title="To Do" value={counts.todo} />
    </Col>
    <Col xs={24} sm={12} lg={6}>
      <DashboardCard title="In Progress" value={counts.inProgress} />
    </Col>
    <Col xs={24} sm={12} lg={6}>
      <DashboardCard title="Completed" value={counts.completed} />
    </Col>
  </Row>
)

export default DashboardSummaryCards