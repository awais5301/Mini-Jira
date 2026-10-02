import { Col, Row } from 'antd'

import PieChart from '../PieChart'
import DashboardChart from './DashboardChart'
import BurnDownChart from '../BurnDownChart'
import type { Issue, Sprint } from '../../../types/common'

interface DashboardChartsProps {
  issues: Issue[]
  sprintTaskData: Array<{ sprint: string; count: number }>
  sprintFilter: string
  selectedSprint?: Sprint
  projectSprints: Sprint[]
}

const DashboardCharts = ({
  issues,
  sprintTaskData,
  sprintFilter,
  selectedSprint,
  projectSprints,
}: DashboardChartsProps) => (
  <>
    <Row gutter={[16, 16]}>
      <Col xs={24} lg={12}>
        <PieChart issues={issues} />
      </Col>
      <Col xs={24} lg={12}>
        <DashboardChart
          title="Issues by Sprint"
          description={
            sprintFilter === 'all'
              ? 'Issues across all sprints'
              : selectedSprint
                ? `Issues in ${selectedSprint.name}`
                : 'Issues by sprint'
          }
          data={sprintTaskData}
          xKey="sprint"
          dataKey="count"
          valueLabel="Issues"
        />
      </Col>
    </Row>

    <div style={{ marginTop: 16 }}>
      <BurnDownChart
        issues={issues}
        sprints={projectSprints}
        selectedSprint={sprintFilter}
      />
    </div>
  </>
)

export default DashboardCharts