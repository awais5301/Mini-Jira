import { useMemo } from 'react'
import { Card, Typography, Empty, Spin } from 'antd'
import { CalendarOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const DAY_WIDTH = 72
const TASK_COLUMN_WIDTH = 300
const ROW_HEIGHT = 86

interface Assignee {
  _id: string
  Username: string
  Email: string
  role?: string
  Avatar?: string
}

interface Sprint {
  _id: string
  name: string
  startDate?: string | null
  enddate?: string | null
  status?: 'Planned' | 'Active' | 'Completed'
}

interface Issue {
  _id: string
  key: string
  title: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  type: 'Task' | 'Story' | 'Bug'
  priority: 'Low' | 'Medium' | 'High'
  storyPoints?: number
  assignee: Assignee | null
  sprint: Sprint | null
  startDate?: string | null
  endDate?: string | null
}

interface ProjectTimelineProps {
  loading?: boolean
  sprint?: Sprint | null
  issues?: Issue[]
  sprintOptions?: Sprint[]
  selectedSprint: string | null
  onSprintChange: (sprintId: string) => void
}

const isValidDate = (value?: string | null) => {
  if (!value) return false

  const date = new Date(value)

  return !Number.isNaN(date.getTime())
}

const startOfDay = (date: Date) => {
  const result = new Date(date)

  result.setHours(0, 0, 0, 0)

  return result
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

const formatFullDate = (date: Date) => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const getDaysBetween = (
  start: Date,
  end: Date,
) => {
  const millisecondsPerDay =
    1000 * 60 * 60 * 24

  return Math.round(
    (startOfDay(end).getTime() -
      startOfDay(start).getTime()) /
      millisecondsPerDay,
  )
}

const ProjectTimeline = ({
  loading = false,
  sprint,
  issues = [],
  sprintOptions = [],
  selectedSprint,
  onSprintChange,
}: ProjectTimelineProps) => {

  const currentSprint = sprint ?? null


  console.log('PROJECT TIMELINE DATA:', {
    sprint: currentSprint,
    issues,
    sprintOptions,
    selectedSprint,
  })


  const timelineRange = useMemo(() => {
    if (!currentSprint) return null

    if (!isValidDate(currentSprint.startDate)) {
      return null
    }

    if (!isValidDate(currentSprint.enddate)) {
      return null
    }

    let start = startOfDay(
      new Date(currentSprint.startDate!),
    )

    let end = startOfDay(
      new Date(currentSprint.enddate!),
    )

    issues.forEach((issue) => {
      if (isValidDate(issue.startDate)) {
        const issueStart = startOfDay(
          new Date(issue.startDate!),
        )

        if (issueStart < start) {
          start = issueStart
        }

        if (issueStart > end) {
          end = issueStart
        }
      }

      if (isValidDate(issue.endDate)) {
        const issueEnd = startOfDay(
          new Date(issue.endDate!),
        )

        if (issueEnd > end) {
          end = issueEnd
        }
      }
    })

    return {
      start,
      end,
      totalDays:
        getDaysBetween(start, end) + 1,
    }
  }, [currentSprint, issues])


  const timelineDays = useMemo(() => {
    if (!timelineRange) return []

    const days: Date[] = []

    const current = new Date(
      timelineRange.start,
    )

    while (current <= timelineRange.end) {
      days.push(new Date(current))

      current.setDate(
        current.getDate() + 1,
      )
    }

    return days
  }, [timelineRange])

  const getTaskPosition = (
    issue: Issue,
  ) => {
    if (!timelineRange) return null


    if (!isValidDate(issue.startDate)) {
      return {
        type: 'no-start-date' as const,
      }
    }

    const issueStartDate = startOfDay(
      new Date(issue.startDate!),
    )

    const issueEndDate = isValidDate(
      issue.endDate,
    )
      ? startOfDay(
          new Date(issue.endDate!),
        )
      : timelineRange.end


    if (issueEndDate < issueStartDate) {
      return {
        type: 'invalid-date' as const,
      }
    }


    const visibleStart =
      issueStartDate <
      timelineRange.start
        ? timelineRange.start
        : issueStartDate

    const visibleEnd =
      issueEndDate > timelineRange.end
        ? timelineRange.end
        : issueEndDate

    if (visibleEnd < visibleStart) {
      return {
        type: 'outside-range' as const,
      }
    }

    const startOffset = Math.max(
      0,
      getDaysBetween(
        timelineRange.start,
        visibleStart,
      ),
    )


    const duration =
      getDaysBetween(
        visibleStart,
        visibleEnd,
      ) + 1

    return {
      type: 'valid' as const,

      left:
        startOffset * DAY_WIDTH,

      width: Math.max(
        DAY_WIDTH,
        duration * DAY_WIDTH,
      ),

      startDate: issueStartDate,
      endDate: issueEndDate,
    }
  }


  if (loading) {
    return (
      <Card bordered={false}>
        <div
          style={{
            minHeight: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Spin size="large" />
        </div>
      </Card>
    )
  }


  if (!currentSprint) {
    return (
      <Card bordered={false}>
        <Empty description="Select a sprint" />
      </Card>
    )
  }


  if (!timelineRange) {
    return (
      <Card bordered={false}>
        <Empty description="Sprint dates are not available" />
      </Card>
    )
  }

  return (
    <Card
      bordered={false}
      style={{
        width: '100%',
      }}
      bodyStyle={{
        padding: 0,
      }}
    >

      <div
        style={{
          padding: '20px 24px',
          borderBottom:
            '1px solid #f0f0f0',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <Title
              level={4}
              style={{
                margin: 0,
              }}
            >
              Project Timeline
            </Title>

            <Text type="secondary">
              {currentSprint.name}
            </Text>
          </div>


          <select
            value={selectedSprint ?? ''}
            onChange={(event) => {
              onSprintChange(
                event.target.value,
              )
            }}
            style={{
              minWidth: 180,
              height: 40,
              border:
                '1px solid #d9d9d9',
              borderRadius: 6,
              padding: '0 12px',
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            {sprintOptions.map(
              (sprintItem) => (
                <option
                  key={sprintItem._id}
                  value={sprintItem._id}
                >
                  {sprintItem.name}
                </option>
              ),
            )}
          </select>
        </div>


        <div
          style={{
            marginTop: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <CalendarOutlined />

          <Text type="secondary">
            {formatFullDate(
              timelineRange.start,
            )}

            {' → '}

            {formatFullDate(
              timelineRange.end,
            )}
          </Text>
        </div>
      </div>


      <div
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          width: '100%',
        }}
      >
        <div
          style={{
            minWidth:
              TASK_COLUMN_WIDTH +
              timelineRange.totalDays *
                DAY_WIDTH,
          }}
        >

          <div
            style={{
              display: 'flex',
              borderBottom:
                '1px solid #f0f0f0',
              background: '#fafafa',
            }}
          >

            <div
              style={{
                width:
                  TASK_COLUMN_WIDTH,
                minWidth:
                  TASK_COLUMN_WIDTH,
                padding:
                  '14px 16px',
                borderRight:
                  '1px solid #f0f0f0',
                fontWeight: 600,
              }}
            >
              Tasks
            </div>


            <div
              style={{
                display: 'flex',
              }}
            >
              {timelineDays.map(
                (day) => (
                  <div
                    key={day.toISOString()}
                    style={{
                      width: DAY_WIDTH,
                      minWidth: DAY_WIDTH,
                      padding:
                        '14px 4px',
                      textAlign:
                        'center',
                      borderRight:
                        '1px solid #f0f0f0',
                    }}
                  >
                    <Text
                      type="secondary"
                      style={{
                        fontSize: 12,
                      }}
                    >
                      {formatDate(day)}
                    </Text>
                  </div>
                ),
              )}
            </div>
          </div>

          {issues.length === 0 ? (
            <div
              style={{
                padding: 50,
                textAlign: 'center',
              }}
            >
              <Empty description="No issues in this sprint" />
            </div>
          ) : (
            issues.map((issue) => {
              const position =
                getTaskPosition(issue)

              return (
                <div
                  key={issue._id}
                  style={{
                    display: 'flex',
                    height: ROW_HEIGHT,
                    borderBottom:
                      '1px solid #f0f0f0',
                  }}
                >
                =
                  <div
                    style={{
                      width:
                        TASK_COLUMN_WIDTH,
                      minWidth:
                        TASK_COLUMN_WIDTH,
                      padding:
                        '12px 16px',
                      borderRight:
                        '1px solid #f0f0f0',
                      display: 'flex',
                      flexDirection:
                        'column',
                      justifyContent:
                        'center',
                      overflow: 'hidden',
                    }}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 13,
                        color:
                          '#1677ff',
                      }}
                    >
                      {issue.key}
                    </Text>

                    <Text
                      ellipsis
                      style={{
                        fontSize: 14,
                        marginTop: 2,
                      }}
                    >
                      {issue.title}
                    </Text>

                    <Text
                      type="secondary"
                      style={{
                        fontSize: 11,
                        marginTop: 4,
                      }}
                    >
                      {isValidDate(
                        issue.startDate,
                      )
                        ? `Start: ${formatFullDate(
                            new Date(
                              issue.startDate!,
                            ),
                          )}`
                        : 'Start: N/A'}

                      {' • '}

                      {isValidDate(
                        issue.endDate,
                      )
                        ? `End: ${formatFullDate(
                            new Date(
                              issue.endDate!,
                            ),
                          )}`
                        : 'No end date'}
                    </Text>
                  </div>

                  <div
                    style={{
                      position:
                        'relative',
                      width:
                        timelineRange.totalDays *
                        DAY_WIDTH,
                      minWidth:
                        timelineRange.totalDays *
                        DAY_WIDTH,
                      height: '100%',
                    }}
                  >

                    {timelineDays.map(
                      (day) => (
                        <div
                          key={day.toISOString()}
                          style={{
                            position:
                              'absolute',
                            top: 0,
                            bottom: 0,
                            left:
                              getDaysBetween(
                                timelineRange.start,
                                day,
                              ) *
                              DAY_WIDTH,
                            width: 1,
                            background:
                              '#f0f0f0',
                          }}
                        />
                      ),
                    )}


                    {position?.type ===
                      'valid' && (
                      <div
                        style={{
                          position:
                            'absolute',
                          left:
                            position.left +
                            4,
                          top: 24,
                          width:
                            position.width -
                            8,
                          minWidth:
                            DAY_WIDTH - 8,
                          height: 36,
                          borderRadius: 8,

                          background:
                            issue.status ===
                            'Done'
                              ? '#52c41a'
                              : issue.status ===
                                  'In Progress'
                                ? '#1677ff'
                                : issue.status ===
                                    'In Review'
                                  ? '#faad14'
                                  : '#bfbfbf',

                          display:
                            'flex',
                          alignItems:
                            'center',
                          padding:
                            '0 10px',
                          overflow:
                            'hidden',
                          boxSizing:
                            'border-box',
                        }}
                        title={`${issue.key} • ${formatFullDate(
                          new Date(
                            issue.startDate!,
                          ),
                        )} → ${
                          issue.endDate
                            ? formatFullDate(
                                new Date(
                                  issue.endDate,
                                ),
                              )
                            : formatFullDate(
                                timelineRange.end,
                              )
                        }`}
                      >
                        <Text
                          ellipsis
                          style={{
                            color:
                              '#fff',
                            fontSize: 12,
                            fontWeight:
                              600,
                          }}
                        >
                          {issue.key}
                        </Text>
                      </div>
                    )}

                    {position?.type ===
                      'no-start-date' && (
                      <div
                        style={{
                          position:
                            'absolute',
                          left: 12,
                          top: 31,
                          fontSize: 12,
                          color:
                            '#999',
                        }}
                      >
                        No start date
                      </div>
                    )}


                    {position?.type ===
                      'invalid-date' && (
                      <div
                        style={{
                          position:
                            'absolute',
                          left: 12,
                          top: 31,
                          fontSize: 12,
                          color:
                            '#ff4d4f',
                        }}
                      >
                        Invalid dates
                      </div>
                    )}


                    {position?.type ===
                      'outside-range' && (
                      <div
                        style={{
                          position:
                            'absolute',
                          left: 12,
                          top: 31,
                          fontSize: 12,
                          color:
                            '#999',
                        }}
                      >
                        Outside sprint range
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </Card>
  )
}

export default ProjectTimeline