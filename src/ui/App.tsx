import Headings from './components/home/headings'
import Home from './components/home/Home'


import useIssue from './hooks/useIssues'


const App = () => {
  const {
    issues,
    updateStatus,
    fetchIssues,
    remove,
  } = useIssue()

  return (
    <div>
      <Headings onCreated={fetchIssues} />
      <Home
        issues={issues}
        updateStatus={updateStatus}
        remove={remove}
        fetchIssue={fetchIssues}
      />
    </div>
  )
}

export default App