import { useState } from 'react'
import { Button, Input, Modal, Space, Typography, message } from 'antd'
import { createProject } from '../../api/project.api'
import type { Project } from '../../types/common'

interface CreateProjectProps {
  open: boolean
  onClose: () => void
  onCreated: (project: Project) => Promise<void>
}

const CreateProject = ({ open, onClose, onCreated }: CreateProjectProps) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const reset = () => {
    setName('')
    setDescription('')
  }

  const handleCreate = async () => {
    const projectName = name.trim()
    const projectDescription = description.trim()
    if (!projectName || !projectDescription) {
      message.error('Please enter a project name and description')
      return
    }

    try {
      setLoading(true)
      const response = await createProject({
        Tittle: projectName,
        subtittle: projectDescription,
      })
      await onCreated(response.proj)
      message.success('Project created successfully')
      reset()
      onClose()
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : 'Unable to create project',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (loading) return
    reset()
    onClose()
  }

  return (
    <Modal
      open={open}
      title="Create Project"
      onCancel={handleClose}
      footer={null}
      destroyOnHidden
    >
      <Space orientation="vertical" size={16} style={{ width: '100%' }}>
        <div>
          <Typography.Text strong>Project Name</Typography.Text>
          <Input
            autoFocus
            maxLength={100}
            placeholder="Enter project name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            style={{ marginTop: 8 }}
          />
        </div>

        <div>
          <Typography.Text strong>Description</Typography.Text>
          <Input.TextArea
            maxLength={250}
            autoSize={{ minRows: 3, maxRows: 5 }}
            placeholder="Describe this project"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            style={{ marginTop: 8 }}
          />
        </div>

        <Button type="primary" block loading={loading} onClick={handleCreate}>
          Create Project
        </Button>
      </Space>
    </Modal>
  )
}

export default CreateProject