import { useEffect, useMemo } from 'react'
import {
  DatePicker,
  Flex,
  Select,
  Typography,
} from 'antd'
import { FilterOutlined } from '@ant-design/icons'
import type { Dayjs } from 'dayjs'

import type {
  Project,
  Sprint,
} from '../../functions/projectsprint.function'

const { Text } = Typography

interface ProjectSprintFiltersProps {
  projects: Project[]
  sprints: Sprint[]

  selectedProject: string
  selectedSprint: string

  onProjectChange: (projectId: string) => void
  onSprintChange: (sprintId: string) => void

  loading?: boolean

  projectWidth?: number
  sprintWidth?: number

  showLabels?: boolean
  showSearch?: boolean

  projectPlaceholder?: string
  sprintPlaceholder?: string

  includeAllProjects?: boolean
  includeAllSprints?: boolean

  autoSelectProject?: boolean
  autoSelectSprint?: boolean

  showDateRange?: boolean
  dateRange?: [Dayjs, Dayjs] | null
  onDateRangeChange?: (
    dates: [Dayjs, Dayjs] | null,
  ) => void

  dateRangeWidth?: number
}

const ProjectSprintFilters = ({
  projects,
  sprints,

  selectedProject,
  selectedSprint,

  onProjectChange,
  onSprintChange,

  loading = false,

  projectWidth = 230,
  sprintWidth = 230,

  showLabels = true,
  showSearch = false,

  projectPlaceholder = 'Select Project',
  sprintPlaceholder = 'Select Sprint',

  includeAllProjects = false,
  includeAllSprints = false,

  autoSelectProject = true,
  autoSelectSprint = true,

  showDateRange = false,
  dateRange = null,
  onDateRangeChange,

  dateRangeWidth = 270,
}: ProjectSprintFiltersProps) => {
  const projectOptions = useMemo(() => {
    const options = projects.map((project) => ({
      value: String(project._id),
      label: project.Tittle,
    }))

    if (includeAllProjects) {
      return [
        {
          value: 'all',
          label: 'All Projects',
        },
        ...options,
      ]
    }

    return options
  }, [projects, includeAllProjects])

  const sprintOptions = useMemo(() => {
    const options = sprints.map((sprint) => ({
      value: String(sprint._id),
      label: sprint.name,
    }))

    if (includeAllSprints) {
      return [
        {
          value: 'all',
          label: 'All Sprints',
        },
        ...options,
      ]
    }

    return options
  }, [sprints, includeAllSprints])

  useEffect(() => {
    if (!autoSelectProject) return

    if (!projectOptions.length) {
      if (selectedProject) {
        onProjectChange('')
      }
      return
    }

    const exists = projectOptions.some(
      (project) =>
        project.value === String(selectedProject),
    )

    if (!selectedProject || !exists) {
      onProjectChange(projectOptions[0].value)
    }
  }, [
    projectOptions,
    selectedProject,
    autoSelectProject,
    onProjectChange,
  ])

  useEffect(() => {
    if (!autoSelectSprint) return

    if (!sprintOptions.length) {
      if (selectedSprint) {
        onSprintChange('')
      }
      return
    }

    if (
      includeAllSprints &&
      selectedSprint === 'all'
    ) {
      return
    }

    const exists = sprintOptions.some(
      (sprint) =>
        sprint.value === String(selectedSprint),
    )

    if (!selectedSprint || !exists) {
      onSprintChange(sprintOptions[0].value)
    }
  }, [
    sprintOptions,
    selectedSprint,
    autoSelectSprint,
    includeAllSprints,
    onSprintChange,
  ])

  return (
    <Flex
      align="end"
      gap={12}
      wrap="wrap"
    >
      <div>
        {showLabels && (
          <Text
            type="secondary"
            style={{
              display: 'block',
              fontSize: 11,
              marginBottom: 5,
              fontWeight: 500,
            }}
          >
            PROJECT
          </Text>
        )}

        <Select
          value={
            selectedProject || undefined
          }
          onChange={onProjectChange}
          options={projectOptions}
          style={{
            width: projectWidth,
          }}
          placeholder={projectPlaceholder}
          suffixIcon={<FilterOutlined />}
          loading={loading}
          showSearch={showSearch}
          optionFilterProp="label"
          allowClear
        />
      </div>

      <div>
        {showLabels && (
          <Text
            type="secondary"
            style={{
              display: 'block',
              fontSize: 11,
              marginBottom: 5,
              fontWeight: 500,
            }}
          >
            SPRINT
          </Text>
        )}

        <Select
          value={
            selectedSprint || undefined
          }
          onChange={onSprintChange}
          options={sprintOptions}
          style={{
            width: sprintWidth,
          }}
          placeholder={
            selectedProject
              ? sprintPlaceholder
              : 'Select Project First'
          }
          disabled={!selectedProject}
          suffixIcon={<FilterOutlined />}
          loading={loading}
          showSearch={showSearch}
          optionFilterProp="label"
          allowClear
        />
      </div>

      {showDateRange && (
        <div>
          {showLabels && (
            <Text
              type="secondary"
              style={{
                display: 'block',
                fontSize: 11,
                marginBottom: 5,
                fontWeight: 500,
              }}
            >
              DATE RANGE
            </Text>
          )}

          <DatePicker.RangePicker
            value={dateRange}
            onChange={(dates) =>
              onDateRangeChange?.(
                dates
                  ? [dates[0]!, dates[1]!]
                  : null,
              )
            }
            format="DD MMM YYYY"
            placeholder={[
              'Start Date',
              'End Date',
            ]}
            size="middle"
            style={{
              width: dateRangeWidth,
            }}
          />
        </div>
      )}
    </Flex>
  )
}

export default ProjectSprintFilters