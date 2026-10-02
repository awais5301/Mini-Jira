import { useState } from 'react'
import Headings from './pages/home/headings'
import Home from './pages/home/Home'
import useIssue from './hooks/useIssues'
import LoadingScreen from './components/LoadingScreen'
import type { BoardFilters } from './types/board'

const App = () => {
  const [boardDataLoading, setBoardDataLoading] = useState(true)
  const {
    issues,
    loading,
    updateStatus,
    fetchIssues,
    remove,
  } = useIssue()

  const [filters, setFilters] = useState<BoardFilters>({
    epic: '',
    priority: '',
    type: '',
    sprint: '',
  })

  const pageLoading = loading || boardDataLoading

  return (
    <>
      {pageLoading && <LoadingScreen />}
      <div style={{ display: pageLoading ? 'none' : undefined }}>
        <Headings
          onCreated={fetchIssues}
          filters={filters}
          setFilters={setFilters}
          onLoadingChange={setBoardDataLoading}
        />
        <Home
          issues={issues}
          updateStatus={updateStatus}
          remove={remove}
          fetchIssue={fetchIssues}
          filters={filters}
          hasSprints={Boolean(filters.sprint)}
        />
      </div>
    </>
  )
}

export default App