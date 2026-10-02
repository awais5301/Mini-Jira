import { useState, type KeyboardEvent } from 'react'
import { Input, message, Tooltip, Typography } from 'antd'
import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
} from '@ant-design/icons'

import { updateSprint } from '../../api/sprint.api'
import type { Sprint } from '../../types/common'

interface SprintNameEditorProps {
  sprint?: Sprint
  onUpdated?: (sprint: Sprint) => void
}

const { Text } = Typography

const SprintNameEditor = ({ sprint, onUpdated }: SprintNameEditorProps) => {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  const cancel = () => {
    setEditing(false)
    setName('')
  }

  const save = async () => {
    const nextName = name.trim()
    if (!nextName) {
      message.warning('Sprint name is required')
      return
    }
    if (!sprint) {
      message.warning('Please select a sprint')
      return
    }
    if (nextName === sprint.name) {
      cancel()
      return
    }

    try {
      setSaving(true)
      await updateSprint(sprint._id, nextName)
      onUpdated?.({ ...sprint, name: nextName })
      cancel()
      message.success('Sprint name updated successfully')
    } catch (error) {
      console.error('Failed to update sprint:', error)
      message.error('Unable to update sprint name')
    } finally {
      setSaving(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') cancel()
  }

  return editing ? (
    <div className="flex min-w-0 items-center gap-1">
      <Input
        autoFocus
        size="small"
        value={name}
        onChange={(event) => setName(event.target.value)}
        onPressEnter={save}
        onKeyDown={handleKeyDown}
        disabled={saving}
        className="w-40!"
        maxLength={100}
      />
      <Tooltip title="Save">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          aria-label="Save sprint name"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-green-600 hover:bg-green-50 disabled:opacity-50"
        >
          <CheckOutlined />
        </button>
      </Tooltip>
      <Tooltip title="Cancel">
        <button
          type="button"
          onClick={cancel}
          disabled={saving}
          aria-label="Cancel editing"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
        >
          <CloseOutlined />
        </button>
      </Tooltip>
    </div>
  ) : (
    <div className="group flex min-w-0 items-center gap-1">
      <Text strong className="truncate text-sm!">
        {sprint?.name}
      </Text>
      {sprint && (
        <Tooltip title="Edit sprint name">
          <button
            type="button"
            onClick={() => {
              setName(sprint.name)
              setEditing(true)
            }}
            aria-label="Edit sprint name"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 opacity-0 transition-all hover:bg-blue-50 hover:text-[#1677ff] group-hover:opacity-100 focus:opacity-100"
          >
            <EditOutlined />
          </button>
        </Tooltip>
      )}
    </div>
  )
}

export default SprintNameEditor