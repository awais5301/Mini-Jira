import {
  Card,
  Empty,
  Tag,
  Typography,
} from 'antd'

import ReactApexChart from 'react-apexcharts'

import type { ApexOptions } from 'apexcharts'

import {
  ISSUE_STATUSES,
  getIssuesByStatus,
} from '../../functions/dashboard.function'

import type { Issue } from '../../functions/dashboard.function'

import './style.css'

const { Title, Text } =
  Typography

interface PieChartProps {
  issues: Issue[]
}

const PieChart = ({
  issues,
}: PieChartProps) => {
  const statusData =
    getIssuesByStatus(
      issues,
    )

  const series =
    statusData.map(
      ({ count }) => count,
    )

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      toolbar: {
        show: false,
      },
    },

    labels: ISSUE_STATUSES,

    colors: [
      '#0EA5E9',
      '#F59E0B',
      '#8B5CF6',
      '#10B981',
    ],

    plotOptions: {
      pie: {
        donut: {
          size: '68%',

          labels: {
            show: true,

            name: {
              show: true,
            },

            value: {
              show: true,

              formatter: (
                value,
              ) => `${value}`,
            },

            total: {
              show: true,
              label: 'Total Issues',

              formatter: () =>
                String(
                  issues.length,
                ),
            },
          },
        },
      },
    },

    stroke: {
      width: 0,
    },

    dataLabels: {
      enabled: false,
    },

    legend: {
      position: 'bottom',
      fontSize: '13px',

      markers: {
        size: 6,
      },

      itemMargin: {
        horizontal: 8,
        vertical: 4,
      },
    },

    tooltip: {
      y: {
        formatter: (
          value,
        ) => `${value} Issues`,
      },
    },

    responsive: [
      {
        breakpoint: 1200,

        options: {
          chart: {
            height: 330,
          },

          legend: {
            fontSize: '12px',

            itemMargin: {
              horizontal: 5,
              vertical: 3,
            },
          },
        },
      },

      {
        breakpoint: 768,

        options: {
          chart: {
            height: 320,
          },

          legend: {
            position: 'bottom',
          },
        },
      },

      {
        breakpoint: 480,

        options: {
          chart: {
            height: 300,
          },

          legend: {
            fontSize: '12px',

            itemMargin: {
              horizontal: 4,
              vertical: 3,
            },
          },
        },
      },
    ],
  }

  return (
    <Card
      bordered={false}
      style={{
        width: '100%',
        height: '100%',
        minHeight: 430,
        borderRadius: 16,
      }}
      styles={{
        body: {
          padding: 20,
          height: '100%',
        },
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent:
            'space-between',
          alignItems:
            'flex-start',
          marginBottom: 12,
          gap: 12,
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
            Issues by Status
          </Title>

          <Text type="secondary">
            Distribution of issues by status
          </Text>
        </div>

        <Tag color="blue">
          {issues.length} Issues
        </Tag>
      </div>

      {issues.length === 0 ? (
        <div
          style={{
            height: 330,
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              'center',
          }}
        >
          <Empty description="No issues found" />
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent:
              'center',
            alignItems:
              'center',
            overflow: 'hidden',
          }}
        >
          <ReactApexChart
            options={options}
            series={series}
            type="donut"
            width="100%"
            height={330}
          />
        </div>
      )}
    </Card>
  )
}

export default PieChart