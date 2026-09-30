import { useState } from 'react'

import {
  Card as AntCard,
  Empty,
  Flex,
  Space,
  Tag,
  Typography,
} from 'antd'

import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  SyncOutlined,
  LoadingOutlined,
} from '@ant-design/icons'

import Card from '../../components/issue/Card'
import type { Issue } from '../../types/issue'
import type { DragEvent } from 'react'

const { Text } = Typography

// ======================================================
// STATUS
// ======================================================

type Status =
  | 'To Do'
  | 'In Progress'
  | 'In Review'
  | 'Done'

// ======================================================
// PROPS
// ======================================================

interface Props {
  head: string
  status: Status
  cards: Issue[]

  onDrop: (
    cardId: string,
    newStatus: Status,
  ) => Promise<void>

  remove: (
    id: string,
  ) => Promise<void>

  onEdit: (id: string) => void

  currentSprint?: string
}

// ======================================================
// COMPONENT
// ======================================================

const Colomns = ({
  head,
  status,
  cards,
  onDrop,
  remove,
  onEdit,
  currentSprint,
}: Props) => {
  const [isDragOver, setIsDragOver] =
    useState(false)

  const [isDropping, setIsDropping] =
    useState(false)

  // ======================================================
  // FILTER CARDS
  // ======================================================

  const columnCards = cards.filter(
    (card) => card.status === status,
  )

  // ======================================================
  // STATUS CONFIG
  // ======================================================

  const statusConfig = {
    'To Do': {
      color: '#667085',
      background: '#f2f4f7',
      icon: <ClockCircleOutlined />,
    },

    'In Progress': {
      color: '#1677ff',
      background: '#eaf3ff',
      icon: <SyncOutlined />,
    },

    'In Review': {
      color: '#d97706',
      background: '#fff7e6',
      icon: <EyeOutlined />,
    },

    Done: {
      color: '#16a34a',
      background: '#ecfdf3',
      icon: <CheckCircleOutlined />,
    },
  } as const

  const config = statusConfig[status]

  // ======================================================
  // DROP
  // ======================================================

  const handleDrop = async (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault()

    const cardId =
      e.dataTransfer.getData('cardId')

    if (!cardId) {
      setIsDragOver(false)
      return
    }

    try {
      setIsDropping(true)

      await onDrop(
        cardId,
        status,
      )
    } catch (error) {
      console.error(
        'DROP CARD ERROR:',
        error,
      )
    } finally {
      setIsDropping(false)
      setIsDragOver(false)
    }
  }

  // ======================================================
  // DRAG OVER
  // ======================================================

  const handleDragOver = (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault()

    if (!isDropping) {
      setIsDragOver(true)
    }
  }

  // ======================================================
  // UI
  // ======================================================

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
    >
      <AntCard
        bordered={false}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={() =>
          setIsDragOver(false)
        }
        style={{
          width: '100%',
          minHeight: 500,
          borderRadius: 16,

          background: isDragOver
            ? '#f0f7ff'
            : '#f8f9fb',

          border: isDragOver
            ? '2px dashed #1677ff'
            : '1px solid #e6e8ec',

          boxShadow: isDragOver
            ? '0 0 0 4px rgba(22,119,255,0.08)'
            : '0 1px 2px rgba(16,24,40,0.03)',

          transition:
            'all 0.2s ease',

          overflow: 'hidden',
        }}
        styles={{
          header: {
            minHeight: 62,
            padding: '0 16px',

            borderBottom:
              '1px solid #eaecf0',

            background: '#ffffff',
          },

          body: {
            padding: 12,
            minHeight: 438,

            boxSizing: 'border-box',
          },
        }}

        // ==================================================
        // HEADER
        // ==================================================

        title={
          <Flex
            align="center"
            justify="space-between"
            style={{
              width: '100%',
            }}
          >
            {/* LEFT SIDE */}

            <Flex
              align="center"
              gap={10}
            >
              {/* STATUS DOT */}

              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background:
                    config.color,

                  display: 'inline-block',

                  boxShadow: `0 0 0 3px ${config.background}`,
                }}
              />

              {/* STATUS */}

              <Text
                strong
                style={{
                  fontSize: 14,
                  color: '#344054',
                  lineHeight: 1,
                }}
              >
                {head}
              </Text>

              {/* STATUS ICON */}

              <span
                style={{
                  color: config.color,
                  fontSize: 14,
                  display: 'flex',
                }}
              >
                {config.icon}
              </span>
            </Flex>

            {/* COUNT */}

            <div
              style={{
                minWidth: 26,
                height: 26,
                padding: '0 7px',

                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',

                borderRadius: 8,

                background:
                  config.background,

                color: config.color,

                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {columnCards.length}
            </div>
          </Flex>
        }
      >
        {/* ==================================================
            DROP OVERLAY
        ================================================== */}

        {isDropping && (
          <div
            style={{
              position: 'absolute',
              inset: 0,

              zIndex: 10,

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              background:
                'rgba(255,255,255,0.78)',

              backdropFilter:
                'blur(3px)',

              borderRadius: 16,
            }}
          >
            <Flex
              vertical
              align="center"
              gap={10}
            >
              <div
                style={{
                  width: 42,
                  height: 42,

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',

                  borderRadius: 12,

                  background:
                    '#eaf3ff',
                }}
              >
                <LoadingOutlined
                  spin
                  style={{
                    fontSize: 20,
                    color: '#1677ff',
                  }}
                />
              </div>

              <Text
                strong
                style={{
                  fontSize: 13,
                  color: '#344054',
                }}
              >
                Updating status...
              </Text>
            </Flex>
          </div>
        )}

        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {columnCards.length === 0 ? (
          <div
            style={{
              minHeight: 410,

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              padding: 20,
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '30px 15px',

                borderRadius: 12,

                border:
                  '1px dashed #d9dde5',

                background:
                  'rgba(255,255,255,0.5)',

                textAlign: 'center',
              }}
            >
              <Empty
                image={
                  Empty.PRESENTED_IMAGE_SIMPLE
                }
                imageStyle={{
                  height: 50,
                }}
                description={
                  <Flex
                    vertical
                    align="center"
                    gap={3}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 13,
                        color: '#667085',
                      }}
                    >
                      No tasks here
                    </Text>

                    <Text
                      type="secondary"
                      style={{
                        fontSize: 11,
                      }}
                    >
                      Drag a task into this column
                    </Text>
                  </Flex>
                }
              />
            </div>
          </div>
        ) : (
          /* ==================================================
             CARDS
          ================================================== */

          <Space
            orientation="vertical"
            size={10}
            style={{
              width: '100%',
            }}
          >
            {columnCards.map(
              (card) => (
                <Card
                  key={card._id}
                  id={card._id}
                  title={card.title}
                  description={
                    card.description
                  }
                  remove={remove}
                  status={card.status}
                  priority={
                    card.priority
                  }
                  Issuekey={card.key}
                  onEdit={onEdit}
                  sprint={
                    card.sprint
                  }
                  currentSprint={
                    currentSprint
                  }
                />
              ),
            )}
          </Space>
        )}
      </AntCard>
    </div>
  )
}

export default Colomns