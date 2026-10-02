import { useState } from 'react'
import {
  Button,
  DatePicker,
  Input,
  Modal,
  Space,
  Typography,
  message,
} from 'antd'
import dayjs from 'dayjs'
import { createSprint } from '../../api/sprint.api'
import type { Sprint } from '../../types/sprint'

interface CreateSprintProps {
  open: boolean
  projectId: string
  onClose: () => void
  onCreated: (sprint: Sprint) => Promise<void>
}

const CreateSprint = ({
  open,
  projectId,
  onClose,
  onCreated,
}: CreateSprintProps) => {
  const [name, setName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [enddate, setEnddate] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCreate = async () => {
    if (!name.trim() || !startDate || !enddate || !projectId) {
      message.error('Select a project and fill all fields')
      return
    }

    if (new Date(startDate) >= new Date(enddate)) {
      message.error('End date must be after start date')
      return
    }

    try {
      setLoading(true)

      const createdSprint = await createSprint({
        name: name.trim(),
        startDate,
        enddate,
        project: projectId,
      })

      message.success('Sprint created successfully')

      setName('')
      setStartDate('')
      setEnddate('')

      await onCreated(createdSprint)

      onClose()
    } catch (error) {
      console.error('CREATE SPRINT ERROR:', error)
      message.error('Unable to create sprint')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (loading) return

    setName('')
    setStartDate('')
    setEnddate('')
    onClose()
  }

  return (
    <Modal
      open={open}
      title="Create Sprint"
      onCancel={handleClose}
      footer={null}
      destroyOnHidden
    >
      <Space
        orientation="vertical"
        size={16}
        style={{ width: '100%' }}
      >
        <div>
          <Typography.Text strong>
            Sprint Name
          </Typography.Text>

          <Input
            placeholder="Enter sprint name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginTop: 8 }}
          />
        </div>

        <div>
          <Typography.Text strong>
            Start Date
          </Typography.Text>

          <DatePicker
            style={{
              width: '100%',
              marginTop: 8,
            }}
            value={startDate ? dayjs(startDate) : null}
            onChange={(date) => {
              setStartDate(
                date ? date.format('YYYY-MM-DD') : ''
              )
            }}
          />
        </div>

        <div>
          <Typography.Text strong>
            End Date
          </Typography.Text>

          <DatePicker
            style={{
              width: '100%',
              marginTop: 8,
            }}
            value={enddate ? dayjs(enddate) : null}
            onChange={(date) => {
              setEnddate(
                date ? date.format('YYYY-MM-DD') : ''
              )
            }}
          />
        </div>

        <Button
          type="primary"
          block
          loading={loading}
          onClick={handleCreate}
        >
          Create Sprint
        </Button>
      </Space>
    </Modal>
  )
}

export default CreateSprint