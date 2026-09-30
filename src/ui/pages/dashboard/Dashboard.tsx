import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import { useNavigate } from '@tanstack/react-router'

import {
  Button,
  Card,
  Col,
  Flex,
  Row,
  Tag,
  Typography,
} from 'antd'

import {
  CalendarOutlined,
  ProjectOutlined,
} from '@ant-design/icons'

import PieChart from './PieChart'
import DashboardCard from './components/DashboardCard'
import DashboardChart from './components/DashboardChart'
import BurnDownChart from './BurnDownChart'

import ProjectSprintFilters from '../../components/filtters/fillter'

import { getIssues } from '../../api/issue.api'
import { getProjects } from '../../api/project.api'
import { getSprints } from '../../api/sprint.api'

import {
  getProjectSprints,
  getSelectedProject,
  getSelectedSprint,
  filterIssuesByProjectAndSprint,
  formatDate,
} from '../../functions/projectsprint.function'

import {
  getIssueStatusCounts,
  getIssuesBySprint,
} from '../../functions/dashboard.function'

import type {
  Project,
  Sprint,
  Issue,
} from '../../functions/projectSprint.function'

const { Title, Text } = Typography

const Dashboard = () => {
  const navigate = useNavigate()

  const [issues, setIssues] = useState<Issue[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [sprints, setSprints] = useState<Sprint[]>([])

  const [selectedProject, setSelectedProject] =
    useState('all')

  const [sprintFilter, setSprintFilter] =
    useState('all')

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)

        const [
          projectResponse,
          sprintResponse,
          issueResponse,
        ] = await Promise.all([
          getProjects(),
          getSprints(),
          getIssues(),
        ])

        const projectData: Project[] =
          Array.isArray(projectResponse)
            ? projectResponse
            : Array.isArray(projectResponse?.data)
              ? projectResponse.data
              : []

        const sprintData: Sprint[] =
          Array.isArray(sprintResponse)
            ? sprintResponse
            : Array.isArray(sprintResponse?.data)
              ? sprintResponse.data
              : []

        const issueData: Issue[] =
          Array.isArray(issueResponse)
            ? issueResponse
            : Array.isArray(issueResponse?.data)
              ? issueResponse.data
              : []

        setProjects(projectData)
        setSprints(sprintData)
        setIssues(issueData)

        /*
         * Select first project only when
         * there is no valid project selected.
         */
        if (projectData.length) {
          setSelectedProject((current) => {
            if (current === 'all') {
              return 'all'
            }

            const exists = projectData.some(
              (project: Project) =>
                String(project._id) ===
                String(current),
            )

            return exists
              ? current
              : 'all'
          })
        }
      } catch (error) {
        console.error(
          'Unable to load dashboard data:',
          error,
        )

        setProjects([])
        setSprints([])
        setIssues([])
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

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
      ),
    [
      sprints,
      selectedProject,
    ],
  )

  /*
   * If selected sprint does not belong
   * to selected project, reset to all.
   */
  useEffect(() => {
    if (
      sprintFilter === 'all' ||
      !selectedProject
    ) {
      return
    }

    const exists = projectSprints.some(
      (sprint: Sprint) =>
        String(sprint._id) ===
        String(sprintFilter),
    )

    if (!exists) {
      setSprintFilter('all')
    }
  }, [
    selectedProject,
    projectSprints,
    sprintFilter,
  ])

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

      {/* FILTER CARD */}
      <Card
        bordered={false}
        style={{
          marginBottom: 24,
          borderRadius: 16,
          boxShadow:
            '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        <Flex
          justify="space-between"
          align="center"
          gap={20}
          wrap
        >
          <div>
            <Flex
              align="center"
              gap={8}
            >
              <ProjectOutlined />

              <Text strong>
                Dashboard Filters
              </Text>
            </Flex>

            <Text
              type="secondary"
              style={{
                display: 'block',
                marginTop: 4,
              }}
            >
              Filter dashboard data by
              project and sprint
            </Text>
          </div>

          <ProjectSprintFilters
            projects={projects}
            sprints={projectSprints}
            selectedProject={selectedProject}
            selectedSprint={sprintFilter}
            onProjectChange={
              handleProjectChange
            }
            onSprintChange={
              handleSprintChange
            }
            loading={loading}
            projectWidth={240}
            sprintWidth={220}
            showSearch
            includeAllSprints
            autoSelectProject={false}
            autoSelectSprint={false}
          />
        </Flex>
      </Card>

      {/* SELECTED PROJECT / SPRINT */}
      <Card
        bordered={false}
        size="small"
        style={{
          marginBottom: 24,
          borderRadius: 16,
          boxShadow:
            '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        <Flex
          justify="space-between"
          align="center"
          wrap
          gap={16}
        >
          <div>
            <Flex
              align="center"
              gap={8}
            >
              <ProjectOutlined />

              <Text strong>
                {selectedProjectData?.Tittle ||
                  'All Projects'}
              </Text>
            </Flex>

            {selectedProjectData?.subtittle && (
              <Text
                type="secondary"
                style={{
                  display: 'block',
                  marginTop: 4,
                }}
              >
                {
                  selectedProjectData.subtittle
                }
              </Text>
            )}
          </div>

          <Flex
            align="center"
            gap={8}
            wrap
          >
            <Tag>
              {projectSprints.length}{' '}
              {projectSprints.length === 1
                ? 'Sprint'
                : 'Sprints'}
            </Tag>

            {sprintFilter === 'all' ? (
              <Tag color="blue">
                All Sprints
              </Tag>
            ) : selectedSprint ? (
              <>
                <Tag
                  color={
                    selectedSprint.status ===
                    'Active'
                      ? 'green'
                      : selectedSprint.status ===
                          'Completed'
                        ? 'default'
                        : 'orange'
                  }
                >
                  {selectedSprint.name}
                </Tag>

                {selectedSprint.startDate && (
                  <Flex
                    align="center"
                    gap={5}
                  >
                    <CalendarOutlined />

                    <Text type="secondary">
                      {formatDate(
                        selectedSprint.startDate,
                      )}

                      {selectedSprint.enddate
                        ? ` - ${formatDate(
                            selectedSprint.enddate,
                          )}`
                        : ''}
                    </Text>
                  </Flex>
                )}
              </>
            ) : null}
          </Flex>
        </Flex>
      </Card>

      {/* SUMMARY CARDS */}
      <Row
        gutter={[16, 16]}
        style={{
          marginBottom: 24,
        }}
      >
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="Total Issues"
            value={taskCounts.total}
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="To Do"
            value={taskCounts.todo}
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="In Progress"
            value={
              taskCounts.inProgress
            }
          />
        </Col>

        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <DashboardCard
            title="Completed"
            value={
              taskCounts.completed
            }
          />
        </Col>
      </Row>

      {/* CHARTS */}
      <Row gutter={[16, 16]}>
        <Col
          xs={24}
          lg={12}
        >
          <PieChart
            issues={filteredIssues}
          />
        </Col>

        <Col
          xs={24}
          lg={12}
        >
          <DashboardChart
            title="Issues by Sprint"
            description={
              sprintFilter === 'all'
                ? 'Issues across all sprints'
                : selectedSprint
                  ? `Issues in ${selectedSprint.name}`
                  : 'Issues by sprint'
            }
            data={sprintTaskData}
            xKey="sprint"
            dataKey="count"
            valueLabel="Issues"
            type="bar"
          />
        </Col>
      </Row>

      {/* BURNDOWN */}
      <div
        style={{
          marginTop: 16,
        }}
      >
        <BurnDownChart
          issues={filteredIssues}
          sprints={projectSprints}
          selectedSprint={sprintFilter}
        />
      </div>

      {/* FOOTER BUTTONS */}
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

        <Button
          type="primary"
          onClick={() =>
            navigate({
              to: '/timeline',
            })
          }
        >
          View Timeline
        </Button>
      </Flex>
    </div>
  )
}

export default Dashboard