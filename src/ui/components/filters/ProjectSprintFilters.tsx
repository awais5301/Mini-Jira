import { useEffect, useMemo } from 'react'
import {
  DatePicker,
  Flex,
  Select,
  Typography,
} from 'antd'
import {
  CalendarOutlined,
  FilterOutlined,
  FlagOutlined,
  ProjectOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import type { Dayjs } from 'dayjs'

import type { Project, Sprint } from '../../types/common'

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
  onDateRangeChange?: (dates: [Dayjs, Dayjs] | null) => void
  dateRangeWidth?: number
}

const labelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  marginBottom: 6,
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: 0,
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
  showSearch = true,
  projectPlaceholder = 'Search projects',
  sprintPlaceholder = 'Search sprints',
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
    return includeAllProjects
      ? [{ value: 'all', label: 'All Projects' }, ...options]
      : options
  }, [projects, includeAllProjects])

  const sprintOptions = useMemo(() => {
    const options = sprints.map((sprint) => ({
      value: String(sprint._id),
      label: sprint.name,
    }))
    return includeAllSprints
      ? [{ value: 'all', label: 'All Sprints' }, ...options]
      : options
  }, [sprints, includeAllSprints])

  useEffect(() => {
    if (!autoSelectProject) return
    const exists = projectOptions.some(
      (project) => project.value === String(selectedProject),
    )
    if (!projectOptions.length && selectedProject) onProjectChange('')
    else if (projectOptions.length && (!selectedProject || !exists)) {
      onProjectChange(projectOptions[0].value)
    }
  }, [projectOptions, selectedProject, autoSelectProject, onProjectChange])

  useEffect(() => {
    if (!autoSelectSprint) return
    const exists = sprintOptions.some(
      (sprint) => sprint.value === String(selectedSprint),
    )
    if (!sprintOptions.length && selectedSprint) onSprintChange('')
    else if (
      sprintOptions.length &&
      !(includeAllSprints && selectedSprint === 'all') &&
      (!selectedSprint || !exists)
    ) {
      onSprintChange(sprintOptions[0].value)
    }
  }, [
    sprintOptions,
    selectedSprint,
    autoSelectSprint,
    includeAllSprints,
    onSprintChange,
  ])

  const fieldStyle = (width: number) => ({ width, minWidth: 190 })
  const selectStyle = (width: number) => ({
    width,
    height: 40,
    borderRadius: 8,
  })

  return (
    <Flex
      align="end"
      gap={10}
      wrap="wrap"
      style={showLabels ? {
        padding: 10,
        border: '1px solid #dfe5ea',
        borderRadius: 10,
        background: '#f7f9fa',
      } : undefined}
    >
      <div style={fieldStyle(projectWidth)}>
        {showLabels && (
          <Text type="secondary" style={labelStyle}>
            <ProjectOutlined /> PROJECT
          </Text>
        )}
        <Select
          aria-label="Filter by project"
          value={selectedProject || undefined}
          optionLabelProp="label"
          onChange={onProjectChange}
          options={projectOptions}
          style={selectStyle(projectWidth)}
          placeholder={projectPlaceholder}
          suffixIcon={showSearch ? <SearchOutlined /> : <FilterOutlined />}
          loading={loading}
          showSearch={showSearch}
          optionFilterProp="label"
          allowClear
        />
      </div>

      <div style={fieldStyle(sprintWidth)}>
        {showLabels && (
          <Text type="secondary" style={labelStyle}>
            <FlagOutlined /> SPRINT
          </Text>
        )}
        <Select
          aria-label="Filter by sprint"
          value={selectedSprint || undefined}
          optionLabelProp="label"
          onChange={onSprintChange}
          options={sprintOptions}
          style={selectStyle(sprintWidth)}
          placeholder={selectedProject ? sprintPlaceholder : 'Select a project first'}
          disabled={!selectedProject}
          suffixIcon={showSearch ? <SearchOutlined /> : <FilterOutlined />}
          loading={loading}
          showSearch={showSearch}
          optionFilterProp="label"
          allowClear
        />
      </div>

      {showDateRange && (
        <div style={fieldStyle(dateRangeWidth)}>
          {showLabels && (
            <Text type="secondary" style={labelStyle}>
              <CalendarOutlined /> DATE RANGE
            </Text>
          )}
          <DatePicker.RangePicker
            aria-label="Filter by date range"
            value={dateRange}
            onChange={(dates) =>
              onDateRangeChange?.(dates ? [dates[0]!, dates[1]!] : null)
            }
            format="DD MMM YYYY"
            placeholder={['Start date', 'End date']}
            size="middle"
            style={{ ...selectStyle(dateRangeWidth), width: dateRangeWidth }}
          />
        </div>
      )}
    </Flex>
  )
}

export default ProjectSprintFilters