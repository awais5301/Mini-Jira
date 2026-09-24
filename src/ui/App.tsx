import { useState } from 'react'
import Headings from './components/home/headings'
import Home from './components/home/Home'
import useIssue from './hooks/useIssues'
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  const {
    issues,
    updateStatus,
    fetchIssues,
    remove,
  } = useIssue()

  const [filters, setFilters] = useState({
    epic: '',
    priority: '',
    type: '',
    sprint: '',
  })

  return (

    <div>
      <Headings
        onCreated={fetchIssues}
        filters={filters}
        setFilters={setFilters}
      />

      <Home
        issues={issues}
        updateStatus={updateStatus}
        remove={remove}
        fetchIssue={fetchIssues}
        filters={filters}
      />
    </div>

  )
}

export default App