import Colomns from '../../pages/home/Colomns'
import type { Issue } from '../../types/issue'
import type { Sprint } from '../../types/sprint'
import { useEffect, useState } from 'react'
import { Button, Empty } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import IssueCard from '../../components/Forms/CreateIssue'
import CreateSprint from '../../components/Forms/CreateSprint'
import { getSprints } from '../../api/sprint.api'
import useMe from '../../hooks/useMe'

type Status = 'To Do' | 'In Progress' | 'In Review' | 'Done'

interface HomeProps {
  issues: Issue[]
  updateStatus: (
    id: string,
    status: Issue['status']
  ) => Promise<void>
  remove: (id: string) => Promise<void>
  fetchIssue: () => Promise<void>
  filters: {
    epic: string
    priority: string
    type: string
    sprint: string
  }
}

const Home = ({
  issues,
  updateStatus,
  remove,
  fetchIssue,
  filters,
}: HomeProps) => {
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [sprints, setSprints] = useState<Sprint[]>([])
  const [showCreateSprint, setShowCreateSprint] = useState(false)

  const { role } = useMe()

  const loadSprints = async () => {
    try {
      const data = await getSprints()
      setSprints(data)
    } catch (error) {
      console.error('GET SPRINTS ERROR:', error)
    }
  }

  useEffect(() => {
    loadSprints()
  }, [])

  const filteredIssues = issues.filter((issue) => {
    const epicMatch =
      !filters.epic || issue.epic === filters.epic

    const priorityMatch =
      !filters.priority ||
      issue.priority === filters.priority

    const typeMatch =
      !filters.type || issue.type === filters.type

    const sprintMatch =
      !filters.sprint ||
      (typeof issue.sprint === 'string'
        ? issue.sprint === filters.sprint
        : issue.sprint?._id === filters.sprint)

    return (
      epicMatch &&
      priorityMatch &&
      typeMatch &&
      sprintMatch
    )
  })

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

  if (sprints.length === 0) {
    return (
      <>
        <div
          style={{
            minHeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Empty
            description={
              role === 'admin'
                ? 'No sprint available'
                : 'No sprint assigned to you'
            }
          >
            {role === 'admin' && (
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setShowCreateSprint(true)}
              >
                Create Sprint
              </Button>
            )}
          </Empty>
        </div>

        <CreateSprint
          open={showCreateSprint}
          onClose={() => setShowCreateSprint(false)}
          onCreated={async (newSprint) => {
            setSprints([newSprint])
            setShowCreateSprint(false)
          }}
        />
      </>
    )
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-6 p-6">
        <Colomns
          head="To Do"
          status="To Do"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Progress"
          status="In Progress"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="In Review"
          status="In Review"
          cards={filteredIssues}
          onDrop={handleDrop}
          remove={remove}
          onEdit={handleEdit}
        />

        <Colomns
          head="Done"
          status="Done"
          cards={filteredIssues}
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