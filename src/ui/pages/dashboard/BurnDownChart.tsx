import { useMemo } from 'react'
import ReactApexChart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'
import {
  Card,
  Empty,
  Tag,
  Typography,
} from 'antd'
import {
  filterIssuesBySprint,
  getSelectedSprint,
} from '../../functions/dashboard.function'
import type {
  Issue,
  Sprint,
} from '../../functions/dashboard.function'

const { Title, Text } = Typography

interface SprintBurndownChartProps {
  issues: Issue[]
  sprints: Sprint[]
  selectedSprint: string
}

const COLORS = [
  '#1677ff',
  '#52c41a',
  '#faad14',
  '#ff4d4f',
  '#722ed1',
  '#13c2c2',
]

const SprintBurndownChart = ({
  issues,
  sprints,
  selectedSprint,
}: SprintBurndownChartProps) => {
  const currentSprint = useMemo(
    () =>
      getSelectedSprint(
        sprints,
        selectedSprint,
      ),
    [sprints, selectedSprint],
  )

  const sprintIssues = useMemo(
    () =>
      currentSprint
        ? filterIssuesBySprint(
            issues,
            selectedSprint,
          )
        : [],
    [issues, selectedSprint, currentSprint],
  )

  const selectedSprintData = useMemo(() => {
    if (
      !currentSprint?.startDate ||
      sprintIssues.length === 0
    ) {
      return {
        categories: [],
        remaining: [],
      }
    }

    const startDate = new Date(
      currentSprint.startDate,
    )

    const endDate = currentSprint.enddate
      ? new Date(currentSprint.enddate)
      : new Date(startDate)

    if (!currentSprint.enddate) {
      endDate.setDate(
        startDate.getDate() + 13,
      )
    }

    const totalIssues = sprintIssues.length

    const currentRemaining =
      sprintIssues.filter(
        (issue) => issue.status !== 'Done',
      ).length

    const currentDate = new Date()

    const totalDays = Math.max(
      1,
      Math.ceil(
        (endDate.getTime() -
          startDate.getTime()) /
          (1000 * 60 * 60 * 24),
      ),
    )

    const categories: string[] = []
    const remaining: (number | null)[] = []

    for (
      let day = 0;
      day <= totalDays;
      day++
    ) {
      const date = new Date(startDate)

      date.setDate(
        startDate.getDate() + day,
      )

      categories.push(
        date.toLocaleDateString(
          'en-US',
          {
            month: 'short',
            day: 'numeric',
          },
        ),
      )

      if (date > currentDate) {
        remaining.push(null)
        continue
      }

      if (
        date.toDateString() ===
        currentDate.toDateString()
      ) {
        remaining.push(currentRemaining)
        continue
      }

      const progress = day / totalDays

      const estimatedRemaining =
        Math.round(
          totalIssues -
            totalIssues *
              progress *
              (totalIssues -
                currentRemaining) /
              Math.max(
                totalIssues,
                1,
              ),
        )

      remaining.push(
        Math.max(
          currentRemaining,
          estimatedRemaining,
        ),
      )
    }

    return {
      categories,
      remaining,
    }
  }, [currentSprint, sprintIssues])

  const allSprintsData = useMemo(() => {
    const validSprints = sprints.filter(
      (sprint) => sprint.startDate,
    )

    let maxDays = 0

    const sprintData = validSprints.map(
      (sprint) => {
        const sprintIssues =
          filterIssuesBySprint(
            issues,
            sprint._id,
          )

        const startDate = new Date(
          sprint.startDate!,
        )

        const endDate = sprint.enddate
          ? new Date(sprint.enddate)
          : new Date(startDate)

        if (!sprint.enddate) {
          endDate.setDate(
            startDate.getDate() + 13,
          )
        }

        const totalIssues =
          sprintIssues.length

        const currentRemaining =
          sprintIssues.filter(
            (issue) =>
              issue.status !== 'Done',
          ).length

        const totalDays = Math.max(
          1,
          Math.ceil(
            (endDate.getTime() -
              startDate.getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )

        maxDays = Math.max(
          maxDays,
          totalDays,
        )

        const remaining: (
          | number
          | null
        )[] = []

        for (
          let day = 0;
          day <= totalDays;
          day++
        ) {
          if (totalIssues === 0) {
            remaining.push(0)
            continue
          }

          const progress =
            day / totalDays

          const estimatedRemaining =
            Math.round(
              totalIssues -
                totalIssues *
                  progress *
                  (totalIssues -
                    currentRemaining) /
                  Math.max(
                    totalIssues,
                    1,
                  ),
            )

          remaining.push(
            Math.max(
              currentRemaining,
              estimatedRemaining,
            ),
          )
        }

        return {
          name: sprint.name,
          remaining,
        }
      },
    )

    const categories = Array.from(
      {
        length: maxDays + 1,
      },
      (_, index) =>
        `Day ${index + 1}`,
    )

    return {
      categories,
      sprintData,
    }
  }, [sprints, issues])

  const options: ApexOptions = useMemo(() => {
    const baseOptions: ApexOptions = {
      chart: {
        type: 'line',
        height: 350,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: 3,
        curve: 'smooth',
      },
      markers: {
        size: 4,
        hover: {
          size: 7,
        },
      },
      yaxis: {
        min: 0,
        title: {
          text: 'Remaining Issues',
        },
        forceNiceScale: true,
        decimalsInFloat: 0,
        labels: {
          formatter: (value) =>
            Math.round(value).toString(),
        },
      },
      grid: {
        borderColor: '#f1f1f1',
        strokeDashArray: 3,
      },
      tooltip: {
        y: {
          formatter: (value) =>
            `${value} issues remaining`,
        },
      },
      responsive: [
        {
          breakpoint: 768,
          options: {
            chart: {
              height: 300,
            },
            xaxis: {
              labels: {
                rotate: -45,
              },
            },
          },
        },
      ],
    }

    if (selectedSprint === 'all') {
      return {
        ...baseOptions,
        colors: COLORS,
        xaxis: {
          categories:
            allSprintsData.categories,
          title: {
            text: 'Sprint Timeline',
          },
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            style: {
              fontSize: '12px',
            },
          },
        },
        tooltip: {
          shared: true,
          intersect: false,
          y: {
            formatter: (value) =>
              `${value} issues remaining`,
          },
        },
        legend: {
          position: 'top',
          horizontalAlign: 'left',
        },
      }
    }

    return {
      ...baseOptions,
      colors: ['#1677ff'],
      xaxis: {
        categories:
          selectedSprintData.categories,
        title: {
          text: 'Sprint Timeline',
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          style: {
            fontSize: '12px',
          },
        },
      },
      tooltip: {
        y: {
          formatter: (value) =>
            `${value} issues remaining`,
        },
      },
      legend: {
        position: 'top',
      },
      annotations: {
        yaxis: [
          {
            y: 0,
            borderColor: '#10B981',
            label: {
              text: 'Completed',
            },
          },
        ],
      },
    }
  }, [
    selectedSprint,
    selectedSprintData,
    allSprintsData,
  ])

  const allSprintSeries = useMemo(
    () =>
      allSprintsData.sprintData.map(
        (sprint) => ({
          name: sprint.name,
          data: sprint.remaining,
        }),
      ),
    [allSprintsData],
  )

  const singleSprintSeries = [
    {
      name: 'Remaining Issues',
      data: selectedSprintData.remaining,
    },
  ]

  const hasAllSprintData =
    allSprintsData.sprintData.length > 0

  return (
    <Card
      bordered={false}
      style={{
        borderRadius: 12,
      }}
      styles={{
        body: {
          padding: 24,
        },
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 20,
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <Title
            level={4}
            style={{
              margin: 0,
              marginBottom: 4,
            }}
          >
            Sprint Burndown
          </Title>

          <Text type="secondary">
            Remaining issues throughout
            the sprint
          </Text>
        </div>

        {selectedSprint === 'all' ? (
          <Tag
            color="blue"
            style={{
              margin: 0,
              padding: '4px 10px',
              borderRadius: 6,
            }}
          >
            {sprints.length} Sprints
          </Tag>
        ) : (
          currentSprint && (
            <Tag
              color="blue"
              style={{
                margin: 0,
                padding: '4px 10px',
                borderRadius: 6,
              }}
            >
              {sprintIssues.length} Issues
            </Tag>
          )
        )}
      </div>

      {selectedSprint === 'all' ? (
        !hasAllSprintData ? (
          <div
            style={{
              height: 350,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Empty description="No sprint data available" />
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 16 }}>
              <Text type="secondary">
                Showing burndown for all sprints
              </Text>
            </div>

            <ReactApexChart
              options={options}
              series={allSprintSeries}
              type="line"
              height={350}
            />
          </>
        )
      ) : !currentSprint ? (
        <div
          style={{
            height: 350,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty description="Select a sprint from the dashboard filter" />
        </div>
      ) : sprintIssues.length === 0 ? (
        <div
          style={{
            height: 350,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty description="No issues in this sprint" />
        </div>
      ) : !currentSprint.startDate ? (
        <div
          style={{
            height: 350,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty description="Sprint start date is missing" />
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 16 }}>
            <Text>
              Sprint:{' '}
              <strong>
                {currentSprint.name}
              </strong>
            </Text>

            <br />

            <Text type="secondary">
              {new Date(
                currentSprint.startDate,
              ).toLocaleDateString()}
              {' — '}
              {currentSprint.enddate
                ? new Date(
                    currentSprint.enddate,
                  ).toLocaleDateString()
                : 'No end date'}
            </Text>
          </div>

          <ReactApexChart
            options={options}
            series={singleSprintSeries}
            type="line"
            height={350}
          />
        </>
      )}
    </Card>
  )
}

export default SprintBurndownChart