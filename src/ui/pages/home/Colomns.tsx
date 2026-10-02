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
import type { IssueStatus } from '../../types/common'
import type { DragEvent } from 'react'

const { Text } = Typography


interface Props {
  head: string
  status: IssueStatus
  cards: Issue[]
  visibleCount: number

  onDrop: (
    cardId: string,
    newStatus: IssueStatus,
  ) => Promise<void>

  remove: (
    id: string,
  ) => Promise<void>

  onEdit: (id: string) => void

  currentSprint?: string
}


const Colomns = ({
  head,
  status,
  cards,
  visibleCount,
  onDrop,
  remove,
  onEdit,
  currentSprint,
}: Props) => {
  const [isDragOver, setIsDragOver] =
    useState(false)

  const [isDropping, setIsDropping] =
    useState(false)

  const columnCards = cards.filter(
    (card) => card.status === status,
  )
  const visibleCards = columnCards.slice(0, visibleCount)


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


  const handleDragOver = (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault()

    if (!isDropping) {
      setIsDragOver(true)
    }
  }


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

        title={
          <Flex
            align="center"
            justify="space-between"
            style={{
              width: '100%',
            }}
          >


            <Flex
              align="center"
              gap={10}
            >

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

          <Space
            orientation="vertical"
            size={10}
            style={{
              width: '100%',
            }}
          >
            {visibleCards.map((card) => (
              // console.log(Card)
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
                  createdBy={card.createdBy}
                  currentSprint={
                    currentSprint
                  }
                />
            ))}
          </Space>
        )}
      </AntCard>
    </div>
  )
}

export default Colomns