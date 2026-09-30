import { useEffect, useMemo } from 'react'
import { Select, Flex, Typography } from 'antd'
import { FilterOutlined } from '@ant-design/icons'

import type { Project, Sprint } from '../types/common'

const { Text } = Typography

interface ProjectSprintSelectorProps {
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

  includeAllSprints?: boolean

  autoSelectProject?: boolean
  autoSelectSprint?: boolean
}

const ProjectSprintSelector = ({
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
  includeAllSprints = false,
  autoSelectProject = true,
  autoSelectSprint = true,
}: ProjectSprintSelectorProps) => {
  /*
   * ======================================================
   * PROJECT OPTIONS
   * ======================================================
   */

  const projectOptions = useMemo(
    () =>
      projects.map((project) => ({
        value: String(project._id),
        label: project.Tittle,
      })),
    [projects],
  )

  /*
   * ======================================================
   * SPRINT OPTIONS
   * ======================================================
   */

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

  /*
   * ======================================================
   * AUTO SELECT PROJECT
   * ======================================================
   */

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

  /*
   * ======================================================
   * AUTO SELECT SPRINT
   * ======================================================
   */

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
      const defaultSprint = includeAllSprints
        ? sprintOptions[0].value
        : sprintOptions[0].value

      onSprintChange(defaultSprint)
    }
  }, [
    sprintOptions,
    selectedSprint,
    autoSelectSprint,
    includeAllSprints,
    onSprintChange,
  ])

  /*
   * ======================================================
   * PROJECT CHANGE
   * ======================================================
   */

  const handleProjectChange = (value: string) => {
    onProjectChange(value)
  }

  /*
   * ======================================================
   * SPRINT CHANGE
   * ======================================================
   */

  const handleSprintChange = (value: string) => {
    onSprintChange(value)
  }

  return (
    <Flex
      align="end"
      gap={12}
      wrap="wrap"
    >
      {/* PROJECT */}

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
          onChange={handleProjectChange}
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

      {/* SPRINT */}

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
          onChange={handleSprintChange}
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
    </Flex>
  )
}

export default ProjectSprintSelector