import React from 'react'

import ReactApexChart from 'react-apexcharts'

import type { ApexOptions } from 'apexcharts'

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

const COLORS = [
  '#1677ff',
  '#52c41a',
  '#faad14',
  '#ff4d4f',
  '#722ed1',
  '#13c2c2',
]

const DashboardChart = ({
  title,
  description,
  data,
  xKey,
  dataKey,
  valueLabel = 'Tasks',
  type = 'bar',
}: DashboardChartProps) => {
  /*
   * Total
   */
  const total = data.reduce(
    (sum, item) =>
      sum + Number(item[dataKey] || 0),
    0,
  )

  /*
   * Categories
   */
  const categories = data.map(
    (item) => String(item[xKey]),
  )

  /*
   * Values
   */
  const values = data.map(
    (item) => Number(item[dataKey] || 0),
  )

  /*
   * Empty state
   */
  if (data.length === 0) {
    return (
      <Card
        bordered={false}
        style={{
          width: '100%',
          height: '100%',
          minHeight: 430,
          borderRadius: 16,
          boxShadow:
            '0 1px 2px rgba(0, 0, 0, 0.04)',
        }}
        styles={{
          body: {
            padding: 20,
            height: '100%',
            boxSizing: 'border-box',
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
        </Flex>

        <div
          style={{
            height: 330,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty description="No data available" />
        </div>
      </Card>
    )
  }

  let series: ApexOptions['series']

  let options: ApexOptions

  /*
   * PIE / DONUT
   */
  if (type === 'pie') {
    series = values

    options = {
      chart: {
        type: 'donut',
        toolbar: {
          show: false,
        },
      },

      labels: categories,

      colors: COLORS,

      dataLabels: {
        enabled: true,

        formatter: (
          _value,
          opts,
        ) => {
          const totalValue =
            opts.w.globals.seriesTotals.reduce(
              (sum: number, value: number) =>
                sum + value,
              0,
            )

          const current =
            opts.w.globals.series[
              opts.seriesIndex
            ]

          if (!totalValue) {
            return '0%'
          }

          return `${Math.round(
            (current / totalValue) * 100,
          )}%`
        },
      },

      plotOptions: {
        pie: {
          donut: {
            size: '65%',

            labels: {
              show: true,

              total: {
                show: true,

                label: 'Total',

                formatter: () =>
                  String(total),
              },
            },
          },
        },
      },

      stroke: {
        width: 2,
      },

      legend: {
        position: 'bottom',

        fontSize: '13px',

        itemMargin: {
          horizontal: 8,
          vertical: 4,
        },
      },

      tooltip: {
        y: {
          formatter: (value) =>
            `${value} ${valueLabel}`,
        },
      },

      responsive: [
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
              height: 290,
            },

            legend: {
              fontSize: '12px',
            },
          },
        },
      ],
    }
  }

  /*
   * TIMELINE / LINE
   */
  else if (type === 'timeline') {
    series = [
      {
        name: valueLabel,
        data: values,
      },
    ]

    options = {
      chart: {
        type: 'line',

        toolbar: {
          show: false,
        },

        zoom: {
          enabled: false,
        },
      },

      colors: ['#1677ff'],

      stroke: {
        width: 3,
        curve: 'smooth',
      },

      markers: {
        size: 5,

        hover: {
          sizeOffset: 2,
        },
      },

      dataLabels: {
        enabled: true,

        offsetY: -8,

        style: {
          fontSize: '12px',
          fontWeight: 600,
        },
      },

      xaxis: {
        categories,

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

      yaxis: {
        min: 0,

        forceNiceScale: true,

        labels: {
          formatter: (value) =>
            Math.round(value).toString(),
        },
      },

      grid: {
        borderColor: '#f1f1f1',

        strokeDashArray: 3,

        yaxis: {
          lines: {
            show: true,
          },
        },

        xaxis: {
          lines: {
            show: false,
          },
        },
      },

      tooltip: {
        y: {
          formatter: (value) =>
            `${value} ${valueLabel}`,
        },
      },

      legend: {
        show: false,
      },
    }
  }

  /*
   * BAR
   */
  else {
    series = [
      {
        name: valueLabel,
        data: values,
      },
    ]

    options = {
      chart: {
        type: 'bar',

        toolbar: {
          show: false,
        },
      },

      colors: ['#1677ff'],

      plotOptions: {
        bar: {
          borderRadius: 6,

          columnWidth: '55%',

          dataLabels: {
            position: 'top',
          },
        },
      },

      dataLabels: {
        enabled: true,

        offsetY: -20,

        style: {
          fontSize: '12px',
          fontWeight: 600,
        },

        formatter: (value) =>
          String(value),
      },

      xaxis: {
        categories,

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

      yaxis: {
        min: 0,

        forceNiceScale: true,

        labels: {
          formatter: (value) =>
            Math.round(value).toString(),
        },
      },

      grid: {
        borderColor: '#f1f1f1',

        strokeDashArray: 3,

        yaxis: {
          lines: {
            show: true,
          },
        },

        xaxis: {
          lines: {
            show: false,
          },
        },
      },

      tooltip: {
        y: {
          formatter: (value) =>
            `${value} ${valueLabel}`,
        },
      },

      legend: {
        show: false,
      },

      responsive: [
        {
          breakpoint: 768,

          options: {
            plotOptions: {
              bar: {
                columnWidth: '50%',
              },
            },

            xaxis: {
              labels: {
                style: {
                  fontSize: '11px',
                },
              },
            },
          },
        },
      ],
    }
  }

  /*
   * Card + Chart
   */
  return (
    <Card
      bordered={false}
      style={{
        width: '100%',
        height: '100%',
        minHeight: 430,
        borderRadius: 16,
        boxShadow:
          '0 1px 2px rgba(0, 0, 0, 0.04)',
      }}
      styles={{
        body: {
          padding: 20,
          height: '100%',
          boxSizing: 'border-box',
        },
      }}
    >
      {/* Header */}

      <Flex
        justify="space-between"
        align="flex-start"
        style={{
          marginBottom: 12,
          gap: 12,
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
            flexShrink: 0,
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

      {/* Chart */}

      <div
        style={{
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <ReactApexChart
          options={options}
          series={series}
          type={
            type === 'pie'
              ? 'donut'
              : type === 'timeline'
                ? 'line'
                : 'bar'
          }
          width="100%"
          height={330}
        />
      </div>
    </Card>
  )
}

export default DashboardChart