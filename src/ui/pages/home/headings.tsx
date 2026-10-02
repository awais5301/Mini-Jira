import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'
import CreateProject from '../../components/Forms/CreateProject'
import ErrorMessage from '../../components/errors/ErrorMeassage'

import BoardHeader, {
  type Filters,
} from './BoardHeader'
import useBoardSelection from '../../hooks/useBoardSelection'
import useBoardData from '../../hooks/useBoardData'
import useBoardActions from '../../hooks/useBoardActions'

import useMe from '../../hooks/useMe'

interface HeadingsProps {
  onCreated: () => Promise<void>
  onLoadingChange: (loading: boolean) => void
  filters: Filters
  setFilters: React.Dispatch<React.SetStateAction<Filters>>
}

const Headings = ({
  onCreated,
  onLoadingChange,
  filters,
  setFilters,
}: HeadingsProps) => {
  const { role } = useMe()
  const {
    projects,
    sprints,
    issues,
    loading,
    loadData,
    setProjects,
    setSprints,
  } = useBoardData(onLoadingChange)

  const {
    selectedProject,
    setSelectedProject,
    visibleProjects,
    selectedProjectData,
    projectSprints,
    selectedSprint,
    handleProjectChange,
    handleSprintChange,
  } = useBoardSelection({
    projects,
    sprints,
    issues,
    role,
    filters,
    setFilters,
  })

  const actions = useBoardActions({
    filters,
    setFilters,
    projects,
    setProjects,
    sprints,
    setSprints,
    selectedProject,
    setSelectedProject,
    selectedProjectData,
    selectedSprint,
    onCreated,
    loadData,
  })

  // ======================================================
  // RETURN
  // ======================================================

  return (
    <>
      <BoardHeader
        role={role}
        filters={filters}
        visibleProjects={visibleProjects}
        projectSprints={projectSprints}
        selectedProject={selectedProject}
        selectedProjectData={
          selectedProjectData
        }
        selectedSprint={selectedSprint}
        loading={loading}
        activeFilterCount={actions.activeFilterCount}
        onProjectChange={
          handleProjectChange
        }
        onSprintChange={
          handleSprintChange
        }
        onFilterChange={actions.handleFilterChange}
        clearFilters={actions.clearFilters}
        removeFilter={actions.removeFilter}
        onCreateSprint={() => actions.setShowCreateSprint(true)}
        onCreateProject={() => actions.setShowCreateProject(true)}
        onDeleteSprint={actions.handleDeleteSprint}
        onDeleteProject={actions.handleDeleteProject}
        onCreateIssue={actions.handleCreateIssue}
        onSprintUpdated={actions.handleSprintUpdated}
      />

      {actions.showIssueCard && (
        <IssueCard
          onClose={() => actions.setShowIssueCard(false)}
          onCreated={actions.closeIssue}
        />
      )}

      {actions.showError && (
        <ErrorMessage
          heading="Choose a project and sprint"
          description="Select a project and sprint before creating an issue."
          onClose={() => actions.setShowError(false)}
        />
      )}

      <CreateSprint
        open={actions.showCreateSprint}
        projectId={selectedProject}
        onClose={() => actions.setShowCreateSprint(false)}
        onCreated={async () => {
          actions.setShowCreateSprint(false)
          await loadData()
        }}
      />

      {role === 'admin' && (
        <CreateProject
          open={actions.showCreateProject}
          onClose={() => actions.setShowCreateProject(false)}
          onCreated={actions.handleProjectCreated}
        />
      )}
    </>
  )
}

export default Headings