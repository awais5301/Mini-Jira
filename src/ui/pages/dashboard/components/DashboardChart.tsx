import ReactApexChart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'
import { Card, Empty, Flex, Typography } from 'antd'

const { Title, Text } = Typography

interface DashboardChartProps {
  title: string
  description: string
  data: Record<string, string | number>[]
  xKey: string
  dataKey: string
  valueLabel?: string
}

const DashboardChart = ({
  title,
  description,
  data,
  xKey,
  dataKey,
  valueLabel = 'Tasks',
}: DashboardChartProps) => {
  const total = data.reduce(
    (sum, item) => sum + Number(item[dataKey] || 0),
    0,
  )
  const categories = data.map((item) => String(item[xKey]))
  const values = data.map((item) => Number(item[dataKey] || 0))

  if (!data.length) {
    return (
      <Card
        bordered={false}
        style={{
          width: '100%',
          height: '100%',
          minHeight: 430,
          borderRadius: 16,
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
        }}
        styles={{
          body: {
            padding: 20,
            height: '100%',
            boxSizing: 'border-box',
          },
        }}
      >
        <Flex justify="space-between" align="flex-start" style={{ marginBottom: 20 }}>
          <div>
            <Title level={5} style={{ margin: 0, marginBottom: 4 }}>
              {title}
            </Title>
            <Text type="secondary">{description}</Text>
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

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
    },
    colors: ['#1677ff'],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '55%',
        dataLabels: { position: 'top' },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -20,
      style: { fontSize: '12px', fontWeight: 600 },
      formatter: (value) => String(value),
    },
    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { fontSize: '12px' } },
    },
    yaxis: {
      min: 0,
      forceNiceScale: true,
      labels: { formatter: (value) => Math.round(value).toString() },
    },
    grid: {
      borderColor: '#f1f1f1',
      strokeDashArray: 3,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    tooltip: {
      y: { formatter: (value) => `${value} ${valueLabel}` },
    },
    legend: { show: false },
    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: { bar: { columnWidth: '50%' } },
          xaxis: { labels: { style: { fontSize: '11px' } } },
        },
      },
    ],
  }

  const series: ApexOptions['series'] = [
    { name: valueLabel, data: values },
  ]

  return (
    <Card
      bordered={false}
      style={{
        width: '100%',
        height: '100%',
        minHeight: 430,
        borderRadius: 16,
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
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
        style={{ marginBottom: 12, gap: 12 }}
      >
        <div>
          <Title level={5} style={{ margin: 0, marginBottom: 4 }}>
            {title}
          </Title>
          <Text type="secondary">{description}</Text>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <Text
            type="secondary"
            style={{ display: 'block', fontSize: 12, marginBottom: 4 }}
          >
            Total
          </Text>
          <Title level={4} style={{ margin: 0 }}>
            {total}
          </Title>
        </div>
      </Flex>
      <div style={{ width: '100%', overflow: 'hidden' }}>
        <ReactApexChart
          options={options}
          series={series}
          type="bar"
          width="100%"
          height={330}
        />
      </div>
    </Card>
  )
}

export default DashboardChart
