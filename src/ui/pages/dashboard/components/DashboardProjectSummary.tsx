import { Card, Flex, Tag, Typography } from 'antd'
import { CalendarOutlined, ProjectOutlined } from '@ant-design/icons'

import { formatDate } from '../../../utils/projectSprint'
import type { Project, Sprint } from '../../../types/common'

const { Text } = Typography

interface DashboardProjectSummaryProps {
  project?: Project
  projectSprints: Sprint[]
  selectedSprintId: string
  selectedSprint?: Sprint
}

const DashboardProjectSummary = ({
  project,
  projectSprints,
  selectedSprintId,
  selectedSprint,
}: DashboardProjectSummaryProps) => (
  <Card
    bordered={false}
    size="small"
    style={{
      marginBottom: 24,
      borderRadius: 16,
      boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
    }}
  >
    <Flex justify="space-between" align="center" wrap gap={16}>
      <div>
        <Flex align="center" gap={8}>
          <ProjectOutlined />
          <Text strong>{project?.Tittle || 'All Projects'}</Text>
        </Flex>
        {project?.subtittle && (
          <Text
            type="secondary"
            style={{ display: 'block', marginTop: 4 }}
          >
            {project.subtittle}
          </Text>
        )}
      </div>

      <Flex align="center" gap={8} wrap>
        <Tag>
          {projectSprints.length} {projectSprints.length === 1 ? 'Sprint' : 'Sprints'}
        </Tag>

        {selectedSprintId === 'all' ? (
          <Tag color="blue">All Sprints</Tag>
        ) : selectedSprint ? (
          <>
            <Tag
              color={
                selectedSprint.status === 'Active'
                  ? 'green'
                  : selectedSprint.status === 'Completed'
                    ? 'default'
                    : 'orange'
              }
            >
              {selectedSprint.name}
            </Tag>
            {selectedSprint.startDate && (
              <Flex align="center" gap={5}>
                <CalendarOutlined />
                <Text type="secondary">
                  {formatDate(selectedSprint.startDate)}
                  {selectedSprint.enddate
                    ? ` - ${formatDate(selectedSprint.enddate)}`
                    : ''}
                </Text>
              </Flex>
            )}
          </>
        ) : null}
      </Flex>
    </Flex>
  </Card>
)

export default DashboardProjectSummary
