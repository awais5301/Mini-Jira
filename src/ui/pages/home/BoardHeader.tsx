import { useEffect, useRef, useState } from 'react'

import {
  Avatar,
  Button,
  Tag,
  Typography,
} from 'antd'

import {
  CalendarOutlined,
  PlusOutlined,
  ProjectOutlined,
  UserOutlined,
} from '@ant-design/icons'

import { formatDate } from '../../utils/projectSprint'
import type { Project, Sprint } from '../../types/common'
import Filters from '../../components/filters/Filters'
import SprintNameEditor from '../../components/sprint/SprintNameEditor'
import ProfileCard from '../../components/layout/header/Card'
import useMe from '../../hooks/useMe'

import type { BoardFilters, IssueFilter } from '../../types/board'

const { Title, Text } = Typography

export type Filters = BoardFilters
export type { IssueFilter }

interface BoardHeaderProps {
  role?: string
  filters: BoardFilters
  visibleProjects: Project[]
  projectSprints: Sprint[]
  selectedProject: string
  selectedProjectData?: Project
  selectedSprint?: Sprint
  loading: boolean
  activeFilterCount: number
  onProjectChange: (projectId: string) => void
  onSprintChange: (sprintId: string) => void
  onFilterChange: (filter: IssueFilter, value: string) => void
  clearFilters: () => void
  removeFilter: (filter: IssueFilter) => void
  onCreateSprint: () => void
  onCreateProject: () => void
  onDeleteSprint: () => void
  onDeleteProject: () => void
  onCreateIssue: () => void
  onSprintUpdated?: (sprint: Sprint) => void
}

const BoardHeader = ({
  role,
  filters,
  visibleProjects,
  projectSprints,
  selectedProject,
  selectedProjectData,
  selectedSprint,
  loading,
  activeFilterCount,
  onProjectChange,
  onSprintChange,
  onFilterChange,
  clearFilters,
  removeFilter,
  onCreateProject,
  onCreateSprint,
  onCreateIssue,
  onSprintUpdated,
}: BoardHeaderProps) => {
  const [profileOpen, setProfileOpen] = useState(false)

  const profileRef = useRef<HTMLDivElement>(null)

  const { avatar, role: currentRole } = useMe()

  const userRole = role ?? currentRole

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="border-b border-gray-200 bg-white px-5 py-5">
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2">
              <Title
                level={4}
                className="m-0! shrink-0 text-[21px]! font-semibold!"
              >
                Board
              </Title>

              {selectedProjectData && (
                <>
                  <span className="shrink-0 text-gray-300">/</span>

                  <Text
                    strong
                    className="truncate text-base! text-[#1677ff]!"
                  >
                    {selectedProjectData.Tittle}
                  </Text>

                  <span className="shrink-0 text-gray-300">/</span>

                  <SprintNameEditor
                    sprint={selectedSprint}
                    onUpdated={onSprintUpdated}
                  />
                </>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Filters
              filters={filters}
              projects={visibleProjects}
              sprints={projectSprints}
              selectedProject={selectedProject}
              selectedSprint={filters.sprint}
              loading={loading}
              activeFilterCount={activeFilterCount}
              onProjectChange={onProjectChange}
              onSprintChange={onSprintChange}
              onFilterChange={onFilterChange}
              clearFilters={clearFilters}
              removeFilter={removeFilter}
            />

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={onCreateIssue}
              disabled={!selectedProject || !filters.sprint}
              className="rounded-lg!"
            >
              Create Issue
            </Button>

            {/* Profile */}
            <div ref={profileRef} className="relative ml-1">
              <button
                type="button"
                aria-label="Toggle profile menu"
                aria-expanded={profileOpen}
                onClick={() =>
                  setProfileOpen((previous) => !previous)
                }
                className="flex cursor-pointer items-center justify-center rounded-full p-1 transition-colors duration-150 hover:bg-gray-100"
              >
                <div className="relative">
                  <Avatar
                    src={avatar}
                    size={32}
                    icon={<UserOutlined />}
                  />

                  {userRole === 'admin' && (
                    <span className="absolute -bottom-1.75 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white bg-[#1677ff] px-1.5 py-px text-[8px] font-bold leading-2.75 text-white shadow-sm">
                      ADMIN
                    </span>
                  )}
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-[1001]">
                  <ProfileCard />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-5">
            <Text type="secondary" className="text-xs!">
              {formatDate(selectedSprint?.startDate)}
              {selectedSprint?.enddate &&
                ` – ${formatDate(selectedSprint.enddate)}`}
            </Text>

            {selectedSprint?.status && (
              <Tag
                color={
                  selectedSprint.status === 'Active'
                    ? 'green'
                    : selectedSprint.status === 'Completed'
                      ? 'blue'
                      : 'default'
                }
                className="m-0! rounded-md!"
              >
                {selectedSprint.status}
              </Tag>
            )}
          </div>
        </div>

        {!loading && visibleProjects.length === 0 && (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-8 text-center">
            <ProjectOutlined className="mb-3 text-2xl! text-gray-400" />

            <Text strong className="block text-sm!">
              {userRole === 'admin'
                ? 'No projects yet'
                : 'No assigned projects'}
            </Text>

            <Text type="secondary" className="mt-1 block text-xs!">
              {userRole === 'admin'
                ? 'Create a project to get started.'
                : "You don't have any assigned projects."}
            </Text>

            {userRole === 'admin' && (
              <Button
                type="link"
                icon={<PlusOutlined />}
                onClick={onCreateProject}
                className="mt-2"
              >
                Create Project
              </Button>
            )}
          </div>
        )}

        {!loading &&
          selectedProject &&
          projectSprints.length === 0 && (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-8 text-center">
              <CalendarOutlined className="mb-3 text-2xl! text-gray-400" />

              <Text strong className="block text-sm!">
                {userRole === 'admin'
                  ? 'No sprints yet'
                  : 'No assigned sprints'}
              </Text>

              <Text type="secondary" className="mt-1 block text-xs!">
                {userRole === 'admin'
                  ? 'Create a sprint to start adding issues.'
                  : 'You do not have any assigned sprints.'}
              </Text>

              {userRole === 'admin' && (
                <Button
                  type="link"
                  icon={<PlusOutlined />}
                  onClick={onCreateSprint}
                  className="mt-2"
                >
                  Create Sprint
                </Button>
              )}
            </div>
          )}
      </div>
    </div>
  )
}

export default BoardHeader