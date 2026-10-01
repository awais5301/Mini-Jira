import { filterIssuesBySprint } from '../../functions/projectsprint.function'
import type { Issue, Sprint } from '../../types/common'

const DAY_IN_MS = 1000 * 60 * 60 * 24

const getSprintDates = (sprint: Sprint) => {
  const startDate = new Date(sprint.startDate!)
  const endDate = sprint.enddate
    ? new Date(sprint.enddate)
    : new Date(startDate)

  if (!sprint.enddate) {
    endDate.setDate(startDate.getDate() + 13)
  }

  const totalDays = Math.max(
    1,
    Math.ceil((endDate.getTime() - startDate.getTime()) / DAY_IN_MS),
  )

  return { startDate, totalDays }
}

const estimateRemaining = (
  totalIssues: number,
  currentRemaining: number,
  day: number,
  totalDays: number,
) => {
  const progress = day / totalDays
  const estimate = Math.round(
    totalIssues -
      totalIssues *
        progress *
        (totalIssues - currentRemaining) /
        Math.max(totalIssues, 1),
  )

  return Math.max(currentRemaining, estimate)
}

export const getSelectedSprintBurndown = (
  sprint: Sprint | undefined,
  issues: Issue[],
) => {
  if (!sprint?.startDate || issues.length === 0) {
    return { categories: [], remaining: [] }
  }

  const { startDate, totalDays } = getSprintDates(sprint)
  const totalIssues = issues.length
  const currentRemaining = issues.filter(
    (issue) => issue.status !== 'Done',
  ).length
  const currentDate = new Date()
  const categories: string[] = []
  const remaining: (number | null)[] = []

  for (let day = 0; day <= totalDays; day++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + day)
    categories.push(
      date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    )

    if (date > currentDate) {
      remaining.push(null)
    } else if (date.toDateString() === currentDate.toDateString()) {
      remaining.push(currentRemaining)
    } else {
      remaining.push(
        estimateRemaining(totalIssues, currentRemaining, day, totalDays),
      )
    }
  }

  return { categories, remaining }
}

export const getAllSprintsBurndown = (
  sprints: Sprint[],
  issues: Issue[],
) => {
  const validSprints = sprints.filter((sprint) => sprint.startDate)
  const sprintData = validSprints.map((sprint) => {
    const sprintIssues = filterIssuesBySprint(issues, sprint._id)
    const { totalDays } = getSprintDates(sprint)
    const totalIssues = sprintIssues.length
    const currentRemaining = sprintIssues.filter(
      (issue) => issue.status !== 'Done',
    ).length
    const remaining = Array.from(
      { length: totalDays + 1 },
      (_, day) =>
        totalIssues === 0
          ? 0
          : estimateRemaining(
              totalIssues,
              currentRemaining,
              day,
              totalDays,
            ),
    )

    return { name: sprint.name, remaining, totalDays }
  })

  const maxDays = Math.max(0, ...sprintData.map((sprint) => sprint.totalDays))

  return {
    categories: Array.from(
      { length: maxDays + 1 },
      (_, index) => `Day ${index + 1}`,
    ),
    sprintData: sprintData.map((sprint) => ({
      name: sprint.name,
      remaining: sprint.remaining,
    })),
  }
}
