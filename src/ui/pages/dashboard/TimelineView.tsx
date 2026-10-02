import ReactApexChart from 'react-apexcharts'
import type { ApexAxisChartSeries, ApexOptions } from 'apexcharts'
import type { Dayjs } from 'dayjs'
import {
  Button,
  Card,
  Empty,
  Flex,
  Tag,
  Typography,
} from 'antd'
import {
  CalendarOutlined,
  ReloadOutlined,
} from '@ant-design/icons'

import ProjectSprintFilters from '../../components/filters/ProjectSprintFilters'
import type { Issue, Project, Sprint } from '../../types/common'

const { Title, Text } = Typography

interface TimelineViewProps {
  issues: Issue[]
  projects: Project[]
  sprints: Sprint[]
  selectedProject: string
  selectedSprint: string
  selectedProjectName: string
  selectedSprintName: string
  loading: boolean
  dateRange: [Dayjs, Dayjs] | null
  onProjectChange: (projectId: string) => void
  onSprintChange: (sprintId: string) => void
  onDateRangeChange: (dates: [Dayjs, Dayjs] | null) => void
  onClearDateRange: () => void
  options: ApexOptions
  series: ApexAxisChartSeries
  chartHeight: number
}

const TimelineView = ({
  issues,
  projects,
  sprints,
  selectedProject,
  selectedSprint,
  selectedProjectName,
  selectedSprintName,
  loading,
  dateRange,
  onProjectChange,
  onSprintChange,
  onDateRangeChange,
  onClearDateRange,
  options,
  series,
  chartHeight,
}: TimelineViewProps) => (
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
          borderBottom: '1px solid #f0f0f0',
          background: '#fff',
        }}
      >
        <Flex justify="space-between" align="center" gap={16} wrap="wrap">
          <Flex align="center" gap={12}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 9,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f0f5ff',
                color: '#1677ff',
              }}
            >
              <CalendarOutlined style={{ fontSize: 19 }} />
            </div>
            <div>
              <Title level={4} style={{ margin: 0, fontSize: 18, lineHeight: 1.3 }}>
                Project Timeline
              </Title>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Track issues and tasks across the sprint
              </Text>
            </div>
          </Flex>
          <Tag
            color="blue"
            style={{
              margin: 0,
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: 12,
            }}
          >
            {issues.length} {issues.length === 1 ? 'Issue' : 'Issues'}
          </Tag>
        </Flex>
      </div>

      <div
        style={{
          padding: '16px 24px',
          background: '#fafbfc',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Flex justify="space-between" align="end" gap={12} wrap="wrap">
          <ProjectSprintFilters
            projects={projects}
            sprints={sprints}
            selectedProject={selectedProject}
            selectedSprint={selectedSprint}
            onProjectChange={onProjectChange}
            onSprintChange={onSprintChange}
            loading={loading}
            projectWidth={230}
            sprintWidth={230}
            showSearch
            autoSelectProject={false}
            autoSelectSprint={false}
            showDateRange
            dateRange={dateRange}
            onDateRangeChange={onDateRangeChange}
            dateRangeWidth={270}
          />
          <Button
            size="middle"
            icon={<ReloadOutlined />}
            onClick={onClearDateRange}
            disabled={!dateRange}
          >
            Clear
          </Button>
        </Flex>
      </div>

      <div style={{ padding: '18px 20px 24px', background: '#fff' }}>
        {issues.length > 0 ? (
          <>
            <Flex
              justify="space-between"
              align="center"
              style={{ padding: '0 8px 12px' }}
            >
              <Flex align="center" gap={8}>
                <Text strong style={{ fontSize: 13 }}>
                  {selectedProjectName}
                </Text>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  /
                </Text>
                <Text strong style={{ fontSize: 13 }}>
                  {selectedSprintName}
                </Text>
                <Tag
                  bordered={false}
                  style={{ margin: 0, fontSize: 11, background: '#f5f5f5' }}
                >
                  Timeline
                </Tag>
              </Flex>
              <Text type="secondary" style={{ fontSize: 11 }}>
                Hover over a task for details
              </Text>
            </Flex>
            <div
              style={{
                width: '100%',
                overflowX: 'auto',
                border: '1px solid #f0f0f0',
                borderRadius: 8,
                background: '#fff',
              }}
            >
              <ReactApexChart
                options={options}
                series={series}
                type="rangeBar"
                height={chartHeight}
              />
            </div>
          </>
        ) : (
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
              description={
                !selectedProject
                  ? 'No project available'
                  : !selectedSprint
                    ? 'No sprint available for the selected project'
                    : 'No issues found for the selected filters'
              }
            />
          </div>
        )}
      </div>
    </Card>
  </div>
)

export default TimelineView