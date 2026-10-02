import { useMemo, useState } from 'react'

import { useNavigate } from '@tanstack/react-router'

import {
  Button,
  Flex,
  Typography,
} from 'antd'

import DashboardSummaryCards from './components/DashboardSummaryCards'
import DashboardProjectSummary from './components/DashboardProjectSummary'
import DashboardCharts from './components/DashboardCharts'

import Filters from '../../components/filters/Filters'
import LoadingScreen from '../../components/LoadingScreen'

import useBoardData from '../../hooks/useBoardData'

import {
  getProjectSprints,
  getSelectedProject,
  getSelectedSprint,
  filterIssuesByProjectAndSprint,
  getIssuesBySprint,
} from '../../utils/projectSprint'
import { getIssueStatusCounts } from '../../utils/issueStatus'
const { Title, Text } = Typography

const Dashboard = () => {
  const navigate = useNavigate()

  const { issues, projects, sprints, loading } = useBoardData()

  const [requestedProject, setSelectedProject] =
    useState('all')

  const [requestedSprintFilter, setSprintFilter] =
    useState('all')

  const selectedProject = requestedProject === 'all' || projects.some(
    (project) => String(project._id) === requestedProject,
  )
    ? requestedProject
    : 'all'

  const selectedProjectData = useMemo(
    () =>
      getSelectedProject(
        projects,
        selectedProject,
      ),
    [
      projects,
      selectedProject,
    ],
  )

  const projectSprints = useMemo(
    () =>
      getProjectSprints(
        sprints,
        selectedProject,
        true,
      ),
    [
      sprints,
      selectedProject,
    ],
  )

  const sprintFilter = projectSprints.some(
    (sprint) => String(sprint._id) === requestedSprintFilter,
  )
    ? requestedSprintFilter
    : 'all'

  const handleProjectChange = (
    projectId: string,
  ) => {
    setSelectedProject(projectId || 'all')
    setSprintFilter('all')
  }

  const handleSprintChange = (
    sprintId: string,
  ) => {
    setSprintFilter(sprintId || 'all')
  }

  const filteredIssues = useMemo(
    () =>
      filterIssuesByProjectAndSprint(
        issues,
        selectedProject,
        sprintFilter,
      ),
    [
      issues,
      selectedProject,
      sprintFilter,
    ],
  )

  const taskCounts = useMemo(
    () =>
      getIssueStatusCounts(
        filteredIssues,
      ),
    [filteredIssues],
  )

  const sprintTaskData = useMemo(
    () =>
      getIssuesBySprint(
        filteredIssues,
        projectSprints,
        sprintFilter,
      ),
    [
      filteredIssues,
      projectSprints,
      sprintFilter,
    ],
  )

  const selectedSprint = useMemo(
    () =>
      getSelectedSprint(
        projectSprints,
        sprintFilter,
      ),
    [
      projectSprints,
      sprintFilter,
    ],
  )

  if (loading) return <LoadingScreen />

  return (
    <div
      style={{
        padding: 24,
      }}
    >
      <Flex
        justify="space-between"
        align="center"
        wrap
        gap={16}
        style={{
          marginBottom: 24,
        }}
      >
        <div>
          <Title
            level={2}
            style={{
              margin: 0,
            }}
          >
            Dashboard
          </Title>

          <Text type="secondary">
            Overview of your project tasks
          </Text>
        </div>


          <Filters
            projects={projects}
            sprints={projectSprints}
            selectedProject={selectedProject}
            selectedSprint={sprintFilter}
            loading={loading}
            showPriority={false}
            includeAllProjects
            includeAllSprints
            autoSelectProject={false}
            autoSelectSprint={false}
            onProjectChange={handleProjectChange}
            onSprintChange={handleSprintChange}
          />


      </Flex>

      <DashboardProjectSummary
        project={selectedProjectData}
        projectSprints={projectSprints}
        selectedSprintId={sprintFilter}
        selectedSprint={selectedSprint}
      />

      <DashboardSummaryCards counts={taskCounts} />

      <DashboardCharts
        issues={filteredIssues}
        sprintTaskData={sprintTaskData}
        sprintFilter={sprintFilter}
        selectedSprint={selectedSprint}
        projectSprints={projectSprints}
      />

      <Flex
        justify="flex-end"
        gap={12}
        style={{
          marginTop: 24,
        }}
      >
        <Button
          onClick={() =>
            navigate({
              to: '/issues',
            })
          }
        >
          View All Issues
        </Button>


      </Flex>
    </div>
  )
}

export default Dashboard