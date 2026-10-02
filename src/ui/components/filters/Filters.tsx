import {
    Button,
    Divider,
    Popover,
    Select,
    Tag,
    Typography,
} from 'antd'
import {
    ClearOutlined,
    FilterOutlined,
} from '@ant-design/icons'
import ProjectSprintFilters from './ProjectSprintFilters'
import type { Project, Sprint } from '../../types/common'
import { PRIORITY_OPTIONS } from '../../utils/issueOptions'

type IssueFilter = 'priority'

interface FiltersProps {
    filters?: { priority: string }
    projects: Project[]
    sprints: Sprint[]
    selectedProject: string
    selectedSprint: string
    loading: boolean
    showPriority?: boolean
    includeAllProjects?: boolean
    includeAllSprints?: boolean
    autoSelectProject?: boolean
    autoSelectSprint?: boolean
    activeFilterCount?: number
    onProjectChange: (projectId: string) => void
    onSprintChange: (sprintId: string) => void
    onFilterChange?: (filter: IssueFilter, value: string) => void
    clearFilters?: () => void
    removeFilter?: (filter: IssueFilter) => void
}

const { Text } = Typography

const Filters = ({
    filters,
    projects,
    sprints,
    selectedProject,
    selectedSprint,
    loading,
    showPriority = true,
    includeAllProjects = false,
    includeAllSprints = false,
    autoSelectProject = true,
    autoSelectSprint = true,
    activeFilterCount = 0,
    onProjectChange,
    onSprintChange,
    onFilterChange,
    clearFilters,
    removeFilter,
}: FiltersProps) => {
    const selectedPriority = filters?.priority || ''

    const filterContent = (<div className="w-[280px] max-w-[calc(100vw-48px)]"> <div className="mb-4 flex items-center justify-between gap-3"> <div className="flex items-center gap-2"> <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1677ff]"> <FilterOutlined /> </div>

        <div className="flex flex-col">
            <Text strong className="text-sm!">
                Filters
            </Text>
            <Text type="secondary" className="text-xs!">
                Refine your issues
            </Text>
        </div>
    </div>

        {showPriority && activeFilterCount > 0 && (
            <Button
                type="text"
                size="small"
                icon={<ClearOutlined />}
                onClick={clearFilters}
                className="text-xs!"
            >
                Clear all
            </Button>
        )}
    </div>

        <div className="flex flex-col gap-4">
            <div>
                <Text
                    strong
                    type="secondary"
                    className="mb-2 block text-xs!"
                >
                    PROJECT & SPRINT
                </Text>

                <ProjectSprintFilters
                    projects={projects}
                    sprints={sprints}
                    selectedProject={selectedProject}
                    selectedSprint={selectedSprint}
                    onProjectChange={onProjectChange}
                    onSprintChange={onSprintChange}
                    loading={loading}
                    showLabels={false}
                    showSearch
                    projectWidth={248}
                    sprintWidth={248}
                    projectPlaceholder="Select project"
                    sprintPlaceholder="Select sprint"
                    includeAllProjects={includeAllProjects}
                    includeAllSprints={includeAllSprints}
                    autoSelectProject={autoSelectProject}
                    autoSelectSprint={autoSelectSprint}
                />
            </div>

            {showPriority && (
                <>
                    <Divider className="my-0!" />

                    <div>
                        <Text
                            strong
                            type="secondary"
                            className="mb-2 block text-xs!"
                        >
                            PRIORITY
                        </Text>

                        <Select
                            className="w-full"
                            size="large"
                            placeholder="All priorities"
                            value={selectedPriority || undefined}
                            allowClear
                            onChange={(value) =>
                                onFilterChange?.('priority', value || '')
                            }
                            options={PRIORITY_OPTIONS}
                        />
                    </div>
                </>
            )}
        </div>

        {showPriority && selectedPriority && (
            <div className="mt-4 border-t border-gray-100 pt-3">
                <Text
                    type="secondary"
                    className="mb-2 block text-xs!"
                >
                    ACTIVE FILTERS
                </Text>

                <Tag
                    closable
                    color="blue"
                    className="m-0! rounded-md! px-2 py-1!"
                    onClose={() => removeFilter?.('priority')}
                >
                    Priority: {selectedPriority}
                </Tag>
            </div>
        )}
    </div>


    )

    return (
        <Popover
            trigger="click"
            placement="bottomRight"
            content={filterContent}
            arrow={false}
            styles={{
                body: {
                    padding: 18,
                },
            }}
        >
            <Button
                icon={<FilterOutlined />}
                className="h-9! rounded-lg! border-gray-200! px-3! shadow-sm!"
            > <span>Filters</span>


                {showPriority && activeFilterCount > 0 && (
                    <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1677ff] px-1.5 text-[11px] font-semibold leading-none text-white">
                        {activeFilterCount}
                    </span>
                )}
            </Button>
        </Popover>


    )
}

export default Filters
