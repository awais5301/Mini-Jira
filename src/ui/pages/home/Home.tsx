
import Colomns from './Colomns'
import type { Issue } from '../../types/issue'
import type { IssueStatus } from '../../types/common'
import { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { Empty } from 'antd'
import IssueCard from '../../components/Forms/CreateIssue'
import { filterIssues } from '../../utils/issueFilters'
import { ISSUE_STATUSES } from '../../utils/issueStatus'

const ISSUE_BATCH_SIZE = 10

interface HomeProps {
  issues: Issue[]
  updateStatus: (
    id: string,
    status: Issue['status'],
  ) => Promise<void>
  remove: (id: string) => Promise<void>
  fetchIssue: () => Promise<void>
  filters: {
    epic: string
    priority: string
    type: string
    sprint: string
  }
  hasSprints: boolean
}

const Home = ({
  issues,
  updateStatus,
  remove,
  fetchIssue,
  filters,
  hasSprints,
}: HomeProps) => {
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(ISSUE_BATCH_SIZE)

  useEffect(() => {
    setVisibleCount(ISSUE_BATCH_SIZE)
  }, [filters.epic, filters.priority, filters.type, filters.sprint])

  const filteredIssues = filterIssues(issues, filters)

  const loadMoreIssues = () => {
    setVisibleCount((prev) => prev + ISSUE_BATCH_SIZE)
  }

  const selectedIssue = issues.find(
    (issue) => issue._id === editId,
  )

  const handleDrop = async (
    cardId: string,
    newStatus: IssueStatus,
  ) => {
    await updateStatus(cardId, newStatus)
  }

  const handleEdit = (id: string) => {
    setEditId(id)
    setOpen(true)
  }

  if (!hasSprints) {
    return (
      <div
        style={{
          minHeight: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Empty description="No sprint available for the selected project" />
      </div>
    )
  }

  return (
    <>
      <InfiniteScroll
        dataLength={Math.min(visibleCount, filteredIssues.length)}
        next={loadMoreIssues}
        hasMore={visibleCount < filteredIssues.length}
        scrollThreshold="200px"
        loader={
          <div className="py-4 text-center text-sm text-gray-500">
            Loading more issues...
          </div>
        }
      >
        <div className="grid grid-cols-4 gap-6 p-6">
          {ISSUE_STATUSES.map((status) => (
            <Colomns
              key={status}
              head={status}
              status={status}
              cards={filteredIssues}
              visibleCount={visibleCount}
              onDrop={handleDrop}
              remove={remove}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </InfiniteScroll>

      {open && (
        <IssueCard
          editIssue={selectedIssue}
          onClose={() => {
            setOpen(false)
            setEditId(null)
          }}
          onCreated={async () => {
            await fetchIssue()
            setOpen(false)
            setEditId(null)
          }}
        />
      )}
    </>
  )
}

export default Home