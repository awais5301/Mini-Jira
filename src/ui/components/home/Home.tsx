import Colomns from '../coloms/Colomns'
import type { Issue } from '../../types/issue'
import { useState } from 'react'
import IssueCard from '../createissue/IssueCard'

type Status = 'To Do' | 'In Progress' | 'In Review' | 'Done'

interface HomeProps {
  issues: Issue[]
  updateStatus: (
    id: string,
    status: Issue['status']
  ) => Promise<void>
  remove: (id: string) => Promise<void>
  fetchIssue: () => Promise<void>
}

const Home = ({
  issues,
  updateStatus,
  remove,
  fetchIssue,
}: HomeProps) => {
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)

  const selectedIssue = issues.find(
    (issue) => issue._id === editId
  )

  const handleDrop = async (
    cardId: string,
    newStatus: Status
  ) => {
    await updateStatus(cardId, newStatus)
  }

  const handleEdit = (id: string) => {
    setEditId(id)
    setOpen(true)
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-6 p-6">
        <Colomns
          head="To Do"
          status="To Do"
          cards={issues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Progress"
          status="In Progress"
          cards={issues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Review"
          status="In Review"
          cards={issues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="Done"
          status="Done"
          cards={issues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />
      </div>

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