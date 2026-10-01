import type { ApexOptions } from 'apexcharts'

interface TimelineDataPoint {
  x: string
  y: [number, number]
  key?: string
  assignee: string
  status: string
  priority?: string
}

interface TimelineTooltipContext {
  seriesIndex: number
  dataPointIndex: number
  w: {
    config: {
      series: Array<{ data: TimelineDataPoint[] }>
    }
  }
}

const getTimelineChartOptions = (): ApexOptions => ({
  chart: {
    type: 'rangeBar',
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
    zoom: { enabled: true },
    animations: { enabled: true, speed: 400 },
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
    type: 'datetime',
    labels: {
      datetimeUTC: false,
      style: { fontSize: '11px' },
    },
    axisBorder: { show: true },
    axisTicks: { show: true },
  },
  yaxis: {
    labels: {
      show: true,
      style: { fontSize: '12px', fontWeight: 500 },
      maxWidth: 230,
    },
  },
  grid: {
    borderColor: '#edf0f5',
    strokeDashArray: 3,
    row: {
      colors: ['#ffffff', '#fafbfc'],
      opacity: 0.8,
    },
    padding: { left: 8, right: 20 },
  },
  stroke: { width: 1 },
  fill: { type: 'solid', opacity: 0.85 },
  legend: { show: false },
  dataLabels: { enabled: false },
  tooltip: {
    custom: (context: unknown) => {
      const { seriesIndex, dataPointIndex, w } =
        context as TimelineTooltipContext
      const item = w.config.series[seriesIndex].data[dataPointIndex]
      const startDate = new Date(item.y[0]).toLocaleString()
      const endDate = new Date(item.y[1]).toLocaleString()

      return `
        <div style="padding:14px 16px;min-width:270px;border-radius:10px;background:white;box-shadow:0 8px 24px rgba(0,0,0,0.12);border:1px solid #f0f0f0">
          <div style="font-size:14px;font-weight:600;color:#1f1f1f;margin-bottom:3px">${item.x}</div>
          <div style="color:#8c8c8c;font-size:11px;margin-bottom:12px">${item.key || ''}</div>
          <div style="display:grid;gap:7px;font-size:12px;color:#595959">
            <div><strong style="color:#262626">Start:</strong> ${startDate}</div>
            <div><strong style="color:#262626">End:</strong> ${endDate}</div>
            <div><strong style="color:#262626">Assignee:</strong> ${item.assignee}</div>
            <div><strong style="color:#262626">Status:</strong> ${item.status || '-'}</div>
            <div><strong style="color:#262626">Priority:</strong> ${item.priority || '-'}</div>
          </div>
        </div>
      `
    },
  },
  noData: {
    text: 'No timeline data available',
    align: 'center',
    verticalAlign: 'middle',
    style: { fontSize: '14px' },
  },
})

export default getTimelineChartOptions