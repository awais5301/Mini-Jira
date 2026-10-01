import { useEffect, useMemo, useState } from 'react'
import type { Dayjs } from 'dayjs'

import { getIssues } from '../../api/issue.api'
import { getId, getSprintOptions, filterIssuesByProjectAndSprint } from '../../functions/projectsprint.function'
import type { Issue, Project, Sprint } from '../../types/common'
import TimelineView from './TimelineView'
import getTimelineChartOptions from './timelineChartOptions'

const TimeLineChart = () => {
  const [issues, setIssues] = useState<Issue[]>([])
  const [selectedProject, setSelectedProject] = useState('')
  const [selectedSprint, setSelectedSprint] = useState('')
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadIssues = async () => {
      try {
        setLoading(true)
        const response = await getIssues()
        setIssues(Array.isArray(response) ? response : [])
      } catch (error) {
        console.log('Error on get issues for timeline', error)
        setIssues([])
      } finally {
        setLoading(false)
      }
    }

    void loadIssues()
  }, [])

  const projects = useMemo(() => {
    const projectMap = new Map<string, Project>()

    issues.forEach((issue) => {
      if (!issue.sprint || typeof issue.sprint === 'string') return
      const project = issue.sprint.project
      if (!project) return

      if (typeof project === 'string') {
        projectMap.set(project, { _id: project, Tittle: project })
      } else if (project._id) {
        projectMap.set(String(project._id), project)
      }
    })

    return Array.from(projectMap.values())
  }, [issues])

  useEffect(() => {
    if (!projects.length) {
      setSelectedProject('')
      return
    }

    const projectExists = projects.some(
      (project) => String(project._id) === String(selectedProject),
    )

    if (!selectedProject || !projectExists) {
      setSelectedProject(String(projects[0]._id))
    }
  }, [projects, selectedProject])

  const projectSprints = useMemo(() => {
    if (!selectedProject) return []

    const sprintMap = new Map<string, Sprint>()
    issues.forEach((issue) => {
      if (!issue.sprint || typeof issue.sprint === 'string') return
      const sprint = issue.sprint
      if (getId(sprint.project) !== String(selectedProject)) return
      if (sprint._id) sprintMap.set(String(sprint._id), sprint)
    })

    return Array.from(sprintMap.values()).sort(
      (first, second) =>
        new Date(second.startDate || 0).getTime() -
        new Date(first.startDate || 0).getTime(),
    )
  }, [issues, selectedProject])

  const sprintOptions = useMemo(
    () => getSprintOptions(projectSprints, false),
    [projectSprints],
  )

  useEffect(() => {
    if (!sprintOptions.length) {
      setSelectedSprint('')
      return
    }

    const sprintExists = sprintOptions.some(
      (sprint) => sprint.value === selectedSprint,
    )

    if (!selectedSprint || !sprintExists) {
      setSelectedSprint(sprintOptions[sprintOptions.length - 1].value)
    }
  }, [sprintOptions, selectedSprint])

  const handleProjectChange = (projectId: string) => {
    setSelectedProject(projectId)
    setSelectedSprint('')
  }

  const filteredIssues = useMemo(() => {
    let result = filterIssuesByProjectAndSprint(
      issues,
      selectedProject,
      selectedSprint,
    )

    if (dateRange) {
      const rangeStart = dateRange[0].startOf('day').valueOf()
      const rangeEnd = dateRange[1].endOf('day').valueOf()

      result = result.filter((issue) => {
        if (!issue.startDate) return false
        const issueStart = new Date(issue.startDate).getTime()
        const issueEnd = issue.endDate
          ? new Date(issue.endDate).getTime()
          : issueStart

        return issueStart <= rangeEnd && issueEnd >= rangeStart
      })
    }

    return result
  }, [issues, selectedProject, selectedSprint, dateRange])

  const selectedProjectName =
    projects.find((project) => String(project._id) === String(selectedProject))?.Tittle ||
    'Project'
  const selectedSprintName =
    sprintOptions.find((sprint) => sprint.value === selectedSprint)?.label ||
    'Sprint Timeline'

  const series = useMemo(
    () => [
      {
        name: 'Tasks',
        data: filteredIssues.map((issue) => ({
          x: issue.title,
          y: [
            new Date(issue.startDate!).getTime(),
            new Date(issue.endDate || issue.startDate!).getTime(),
          ],
          assignee:
            typeof issue.assignee === 'object'
              ? issue.assignee?.Username || 'Unassigned'
              : 'Unassigned',
          status: issue.status,
          priority: issue.priority,
          key: issue.key,
        })),
      },
    ],
    [filteredIssues],
  )

  return (
    <TimelineView
      issues={filteredIssues}
      projects={projects}
      sprints={projectSprints}
      selectedProject={selectedProject}
      selectedSprint={selectedSprint}
      selectedProjectName={selectedProjectName}
      selectedSprintName={selectedSprintName}
      loading={loading}
      dateRange={dateRange}
      onProjectChange={handleProjectChange}
      onSprintChange={setSelectedSprint}
      onDateRangeChange={setDateRange}
      onClearDateRange={() => setDateRange(null)}
      options={getTimelineChartOptions()}
      series={series}
      chartHeight={Math.max(480, filteredIssues.length * 46)}
    />
  )
}

export default TimeLineChart
