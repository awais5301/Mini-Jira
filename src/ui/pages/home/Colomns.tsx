import { useState } from 'react'

import { Card as AntCard, Space, Typography } from 'antd'

import Card from '../../components/issue/Card'

import type { Issue } from '../../types/issue'

import type { DragEvent } from 'react'

const { Text } = Typography

type Status = 'To Do' | 'In Progress' | 'In Review' | 'Done'

interface Props {
  head: string
  status: Status
  cards: Issue[]
  onDrop: (cardId: string, newStatus: Status) => Promise<void>
  remove: (id: string) => Promise<void>
  onEdit: (id: string) => void
  currentSprint?: string
}

const Colomns = ({
  head,
  status,
  cards,
  onDrop,
  remove,
  onEdit,
  currentSprint,
}: Props) => {
  const [isDragOver, setIsDragOver] = useState(false)

  const columnCards = cards.filter(
    (card) => card.status === status
  )

  const handleDrop = async (
    e: DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault()

    const cardId = e.dataTransfer.getData('cardId')

    await onDrop(cardId, status)

    setIsDragOver(false)
  }

  return (
    <AntCard
      title={
        <Text
          type="secondary"
          style={{
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          {head} ({columnCards.length})
        </Text>
      }
      onDragOver={(e) => {
        e.preventDefault()
        setIsDragOver(true)
      }}
      onDrop={handleDrop}
      onDragLeave={() => setIsDragOver(false)}
      style={{
        width: '100%',
        minHeight: 500,
        borderColor: isDragOver ? '#1677ff' : '#f0f0f0',
        transition: 'all 0.2s ease',
      }}
      styles={{
        body: {
          padding: 12,
        },
      }}
    >
      {columnCards.length === 0 ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 400,
          }}
        >
          <Text type="secondary">No Task Assigned</Text>
        </div>
      ) : (
        <Space
          orientation="vertical"
          size={8}
          style={{
            width: '100%',
          }}
        >
          {columnCards.map((card) => (
            <Card
              key={card._id}
              onEdit={onEdit}
              id={card._id}
              title={card.title}
              description={card.description}
              remove={remove}
              status={card.status}
              priority={card.priority}
              Issuekey={card.key}
              sprint={card.sprint}
              currentSprint={currentSprint}
            />
          ))}
        </Space>
      )}
    </AntCard>
  )
}

export default Colomns