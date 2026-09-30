import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import ReactApexChart from 'react-apexcharts'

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

import dayjs, {
  type Dayjs,
} from 'dayjs'

import { getIssues } from '../../api/issue.api'

import ProjectSprintFilters from '../../components/filtters/fillter'

import {
  getId,
  getSprintOptions,
  filterIssuesByProjectAndSprint,
} from '../../functions/dashboard.function'

import type {
  Issue,
  Project,
  Sprint,
} from '../../functions/dashboard.function'

import './style.css'

const { Title, Text } = Typography

const ApexChart = () => {
  const [issues, setIssues] =
    useState<Issue[]>([])

  const [selectedProject, setSelectedProject] =
    useState('')

  const [selectedSprint, setSelectedSprint] =
    useState('')

  const [dateRange, setDateRange] =
    useState<[Dayjs, Dayjs] | null>(null)

  const [loading, setLoading] =
    useState(false)

  const loadIssues = async () => {
    try {
      setLoading(true)

      const res = await getIssues()

      setIssues(
        Array.isArray(res) ? res : [],
      )
    } catch (error) {
      console.log(
        'Error on get issues for timeline',
        error,
      )

      setIssues([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadIssues()
  }, [])

  const projects = useMemo(() => {
    const map = new Map<
      string,
      Project
    >()

    issues.forEach((issue) => {
      if (
        !issue.sprint ||
        typeof issue.sprint === 'string'
      ) {
        return
      }

      const project =
        issue.sprint.project

      if (!project) return

      if (typeof project === 'string') {
        map.set(project, {
          _id: project,
          Tittle: project,
        })
      } else if (project._id) {
        map.set(
          String(project._id),
          project,
        )
      }
    })

    return Array.from(
      map.values(),
    )
  }, [issues])

  useEffect(() => {
    if (!projects.length) {
      setSelectedProject('')
      return
    }

    const exists = projects.some(
      (project) =>
        String(project._id) ===
        String(selectedProject),
    )

    if (!selectedProject || !exists) {
      setSelectedProject(
        String(projects[0]._id),
      )
    }
  }, [
    projects,
    selectedProject,
  ])

  const projectSprints = useMemo(() => {
    if (!selectedProject) return []

    const map = new Map<
      string,
      Sprint
    >()

    issues.forEach((issue) => {
      if (
        !issue.sprint ||
        typeof issue.sprint === 'string'
      ) {
        return
      }

      const sprint = issue.sprint

      if (
        getId(sprint.project) !==
        String(selectedProject)
      ) {
        return
      }

      if (sprint._id) {
        map.set(
          String(sprint._id),
          sprint,
        )
      }
    })

    return Array.from(
      map.values(),
    ).sort(
      (a, b) =>
        new Date(
          b.startDate || 0,
        ).getTime() -
        new Date(
          a.startDate || 0,
        ).getTime(),
    )
  }, [
    issues,
    selectedProject,
  ])

  const sprintOptions = useMemo(
    () =>
      getSprintOptions(
        projectSprints,
      ),
    [projectSprints],
  )

  useEffect(() => {
    if (!sprintOptions.length) {
      setSelectedSprint('')
      return
    }

    const exists = sprintOptions.some(
      (sprint) =>
        sprint.value ===
        selectedSprint,
    )

    if (!selectedSprint || !exists) {
      setSelectedSprint(
        sprintOptions[
          sprintOptions.length - 1
        ].value,
      )
    }
  }, [
    sprintOptions,
    selectedSprint,
  ])

  const handleProjectChange = (
    projectId: string,
  ) => {
    setSelectedProject(projectId)
    setSelectedSprint('')
  }

  const filteredIssues = useMemo(() => {
    let result =
      filterIssuesByProjectAndSprint(
        issues,
        projectSprints,
        selectedSprint,
      )

    if (dateRange) {
      const [
        startDate,
        endDate,
      ] = dateRange

      const rangeStart =
        startDate
          .startOf('day')
          .valueOf()

      const rangeEnd =
        endDate
          .endOf('day')
          .valueOf()

      result = result.filter(
        (issue) => {
          if (!issue.startDate) {
            return false
          }

          const issueStart =
            new Date(
              issue.startDate,
            ).getTime()

          const issueEnd =
            issue.endDate
              ? new Date(
                  issue.endDate,
                ).getTime()
              : issueStart

          return (
            issueStart <= rangeEnd &&
            issueEnd >= rangeStart
          )
        },
      )
    }

    return result
  }, [
    issues,
    projectSprints,
    selectedSprint,
    dateRange,
  ])

  const selectedProjectName =
    projects.find(
      (project) =>
        String(project._id) ===
        String(selectedProject),
    )?.Tittle || 'Project'

  const selectedSprintName =
    sprintOptions.find(
      (sprint) =>
        sprint.value ===
        selectedSprint,
    )?.label || 'Sprint Timeline'

  const series = useMemo(
    () => [
      {
        name: 'Tasks',

        data: filteredIssues.map(
          (issue) => ({
            x: issue.title,

            y: [
              new Date(
                issue.startDate!,
              ).getTime(),

              new Date(
                issue.endDate ||
                  issue.startDate!,
              ).getTime(),
            ],

            assignee:
              typeof issue.assignee ===
              'object'
                ? issue.assignee?.Username ||
                  'Unassigned'
                : 'Unassigned',

            status: issue.status,
            priority: issue.priority,
            key: issue.key,
          }),
        ),
      },
    ],
    [filteredIssues],
  )

  const chartHeight = Math.max(
    480,
    filteredIssues.length * 46,
  )

  const clearFilters = () => {
    setDateRange(null)
  }

  const options = {
    chart: {
      type: 'rangeBar' as const,

      toolbar: {
        show: true,

        tools: {
          download: true,
          selection: false,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },

      zoom: {
        enabled: true,
      },

      animations: {
        enabled: true,
        speed: 400,
      },
    },

    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: '52%',
        borderRadius: 5,
        rangeBarGroupRows: false,
      },
    },

    xaxis: {
      type: 'datetime' as const,

      labels: {
        datetimeUTC: false,

        style: {
          fontSize: '11px',
        },
      },

      axisBorder: {
        show: true,
      },

      axisTicks: {
        show: true,
      },
    },

    yaxis: {
      labels: {
        show: true,

        style: {
          fontSize: '12px',
          fontWeight: 500,
        },

        maxWidth: 230,
      },
    },

    grid: {
      borderColor: '#edf0f5',
      strokeDashArray: 3,

      row: {
        colors: [
          '#ffffff',
          '#fafbfc',
        ],
        opacity: 0.8,
      },

      padding: {
        left: 8,
        right: 20,
      },
    },

    stroke: {
      width: 1,
    },

    fill: {
      type: 'solid',
      opacity: 0.85,
    },

    legend: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      custom: function ({
        seriesIndex,
        dataPointIndex,
        w,
      }: any) {
        const item =
          w.config.series[
            seriesIndex
          ].data[dataPointIndex]

        const startDate =
          new Date(
            item.y[0],
          ).toLocaleString()

        const endDate =
          new Date(
            item.y[1],
          ).toLocaleString()

        return `
          <div
            style="
              padding:14px 16px;
              min-width:270px;
              border-radius:10px;
              background:white;
              box-shadow:0 8px 24px rgba(0,0,0,0.12);
              border:1px solid #f0f0f0;
            "
          >
            <div
              style="
                font-size:14px;
                font-weight:600;
                color:#1f1f1f;
                margin-bottom:3px;
              "
            >
              ${item.x}
            </div>

            <div
              style="
                color:#8c8c8c;
                font-size:11px;
                margin-bottom:12px;
              "
            >
              ${item.key || ''}
            </div>

            <div
              style="
                display:grid;
                gap:7px;
                font-size:12px;
                color:#595959;
              "
            >
              <div>
                <strong style="color:#262626">
                  Start:
                </strong>
                ${startDate}
              </div>

              <div>
                <strong style="color:#262626">
                  End:
                </strong>
                ${endDate}
              </div>

              <div>
                <strong style="color:#262626">
                  Assignee:
                </strong>
                ${item.assignee}
              </div>

              <div>
                <strong style="color:#262626">
                  Status:
                </strong>
                ${item.status || '-'}
              </div>

              <div>
                <strong style="color:#262626">
                  Priority:
                </strong>
                ${item.priority || '-'}
              </div>
            </div>
          </div>
        `
      },
    },

    noData: {
      text: 'No timeline data available',
      align: 'center' as const,
      verticalAlign: 'middle' as const,

      style: {
        fontSize: '14px',
      },
    },
  }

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
        styles={{
          body: {
            padding: 0,
          },
        }}
      >
        <div
          style={{
            padding: '20px 24px',
            borderBottom:
              '1px solid #f0f0f0',
            background: '#fff',
          }}
        >
          <Flex
            justify="space-between"
            align="center"
            gap={16}
            wrap="wrap"
          >
            <Flex
              align="center"
              gap={12}
            >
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
                <CalendarOutlined
                  style={{
                    fontSize: 19,
                  }}
                />
              </div>

              <div>
                <Title
                  level={4}
                  style={{
                    margin: 0,
                    fontSize: 18,
                    lineHeight: 1.3,
                  }}
                >
                  Project Timeline
                </Title>

                <Text
                  type="secondary"
                  style={{
                    fontSize: 12,
                  }}
                >
                  Track issues and tasks
                  across the sprint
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
              {filteredIssues.length}{' '}
              {filteredIssues.length === 1
                ? 'Issue'
                : 'Issues'}
            </Tag>
          </Flex>
        </div>

        <div
          style={{
            padding: '16px 24px',
            background: '#fafbfc',
            borderBottom:
              '1px solid #f0f0f0',
          }}
        >
          <Flex
            justify="space-between"
            align="end"
            gap={12}
            wrap="wrap"
          >
            <ProjectSprintFilters
              projects={projects}
              sprints={projectSprints}
              selectedProject={
                selectedProject
              }
              selectedSprint={
                selectedSprint
              }
              onProjectChange={
                handleProjectChange
              }
              onSprintChange={
                setSelectedSprint
              }
              loading={loading}
              projectWidth={230}
              sprintWidth={230}
              showSearch
              autoSelectProject={false}
              autoSelectSprint={false}
              showDateRange
              dateRange={dateRange}
              onDateRangeChange={
                setDateRange
              }
              dateRangeWidth={270}
            />

            <Button
              size="middle"
              icon={
                <ReloadOutlined />
              }
              onClick={clearFilters}
              disabled={!dateRange}
            >
              Clear
            </Button>
          </Flex>
        </div>

        <div
          style={{
            padding: '18px 20px 24px',
            background: '#fff',
          }}
        >
          {filteredIssues.length > 0 ? (
            <>
              <Flex
                justify="space-between"
                align="center"
                style={{
                  padding: '0 8px 12px',
                }}
              >
                <Flex
                  align="center"
                  gap={8}
                >
                  <Text
                    strong
                    style={{
                      fontSize: 13,
                    }}
                  >
                    {selectedProjectName}
                  </Text>

                  <Text
                    type="secondary"
                    style={{
                      fontSize: 13,
                    }}
                  >
                    /
                  </Text>

                  <Text
                    strong
                    style={{
                      fontSize: 13,
                    }}
                  >
                    {selectedSprintName}
                  </Text>

                  <Tag
                    bordered={false}
                    style={{
                      margin: 0,
                      fontSize: 11,
                      background: '#f5f5f5',
                    }}
                  >
                    Timeline
                  </Tag>
                </Flex>

                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                  }}
                >
                  Hover over a task
                  for details
                </Text>
              </Flex>

              <div
                style={{
                  width: '100%',
                  overflowX: 'auto',
                  border:
                    '1px solid #f0f0f0',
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
                image={
                  Empty.PRESENTED_IMAGE_SIMPLE
                }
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
}

export default ApexChart