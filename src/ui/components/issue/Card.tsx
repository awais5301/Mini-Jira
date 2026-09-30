import { useEffect, useState } from 'react'

import {
  EditOutlined,
  EyeOutlined,
} from '@ant-design/icons'

import {
  Avatar,
  Button,
  Card as AntCard,
  Space,
  Tag,
  Typography,
} from 'antd'

import { useNavigate } from '@tanstack/react-router'

import useMe from '../../hooks/useMe'

import type { Sprint } from '../../types/sprint'

import { getSprints } from '../../api/sprint.api'

const { Text, Paragraph } = Typography

interface Props {
  Issuekey: string
  id: string
  title: string
  description: string

  remove: (id: string) => Promise<void>

  status: string
  priority: string

  onEdit: (id: string) => void

  sprint?: Sprint | null

  currentSprint?: string
}

// ======================================================
// RANDOM AVATAR COLOR
// ======================================================

const getRandomColor = () => {
  return `#${Math.floor(
    Math.random() * 16777215,
  )
    .toString(16)
    .padStart(6, '0')}`
}

// ======================================================
// CARD
// ======================================================

const Card = ({
  id,
  title,
  description,
  remove,
  status,
  priority,
  Issuekey,
  onEdit,
  sprint,
}: Props) => {
  const [sprints, setSprints] =
    useState<Sprint[]>([])

  const [isDragging, setIsDragging] =
    useState(false)

  const [color] = useState(
    getRandomColor,
  )

  const navigate = useNavigate()

  const {
    role,
    avatar,
    username,
  } = useMe()

  // ======================================================
  // LOAD SPRINTS
  // ======================================================

  const loadSprints = async () => {
    try {
      const data = await getSprints()

      setSprints(
        Array.isArray(data)
          ? data
          : data?.data || [],
      )
    } catch (error) {
      console.error(
        'GET SPRINTS ERROR:',
        error,
      )
    }
  }

  useEffect(() => {
    loadSprints()
  }, [])

  // ======================================================
  // PRIORITY
  // ======================================================

  const priorityColor =
    priority === 'High'
      ? 'red'
      : priority === 'Medium'
        ? 'orange'
        : 'green'

  // ======================================================
  // AVATAR TEXT
  // ======================================================

  const avText = () => {
    if (!username) {
      return ''
    }

    const parts = username
      .trim()
      .split(/\s+/)

    if (parts.length === 1) {
      return parts[0]
        .charAt(0)
        .toUpperCase()
    }

    return (
      parts[0].charAt(0) +
      parts[parts.length - 1].charAt(0)
    ).toUpperCase()
  }

  // ======================================================
  // OPEN DETAILS
  // ======================================================

  const openDetails = () => {
    navigate({
      to: '/ticketdetails/$id',
      params: {
        id,
      },
    })
  }

  // ======================================================
  // UI
  // ======================================================

  return (
    <AntCard
      draggable
      hoverable
      onDragStart={(e) => {
        e.dataTransfer.setData(
          'cardId',
          id,
        )

        setIsDragging(true)
      }}
      onDragEnd={() => {
        setIsDragging(false)
      }}
      style={{
        width: '100%',
        height: 205,
        margin: 0,
        borderRadius: 12,

        opacity: isDragging ? 0.65 : 1,

        transform: isDragging
          ? 'rotate(2deg) scale(0.97)'
          : 'rotate(0deg) scale(1)',

        transition:
          'transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease',

        cursor: isDragging
          ? 'grabbing'
          : 'grab',

        overflow: 'hidden',
      }}
      styles={{
        body: {
          height: '100%',
          padding: 14,

          display: 'flex',
          flexDirection: 'column',

          boxSizing: 'border-box',
        },
      }}
    >
      {/* ==================================================
          TOP SECTION
      ================================================== */}

      <div
        style={{
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* HEADER */}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              'space-between',

            gap: 8,

            marginBottom: 9,
          }}
        >
          {/* ISSUE KEY */}

          <Tag
            bordered={false}
            style={{
              margin: 0,
              padding: '2px 7px',

              borderRadius: 6,

              background: '#f5f5f5',

              color: '#666',

              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {Issuekey}
          </Tag>

          {/* ACTIONS */}

          <Space size={2}>
            {role === 'admin' && (
              <Button
                type="text"
                size="small"
                icon={
                  <EditOutlined />
                }
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(id)
                }}
                style={{
                  width: 28,
                  height: 28,

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent:
                    'center',

                  color: '#666',
                }}
              />
            )}

            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                openDetails()
              }}
              style={{
                width: 28,
                height: 28,

                display: 'flex',
                alignItems: 'center',
                justifyContent:
                  'center',

                color: '#666',
              }}
            />
          </Space>
        </div>

        {/* TITLE */}

        <Text
          strong
          style={{
            display: 'block',

            fontSize: 14,

            lineHeight: '20px',

            color: '#1f1f1f',

            marginBottom: 5,

            overflow: 'hidden',

            textOverflow: 'ellipsis',

            whiteSpace: 'nowrap',
          }}
          title={title}
        >
          {title}
        </Text>

        {/* DESCRIPTION */}

        <Paragraph
          ellipsis={{
            rows: 2,
          }}
          style={{
            margin: 0,

            color: '#8c8c8c',

            fontSize: 12,

            lineHeight: '18px',

            minHeight: 36,
          }}
        >
          {description || 'No description'}
        </Paragraph>

        {/* SPRINT */}

        {sprint?.name && (
          <div
            style={{
              display: 'flex',

              alignItems: 'center',

              gap: 7,

              marginTop: 9,
            }}
          >
            <Text
              type="secondary"
              style={{
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Sprint
            </Text>

            <Tag
              color="blue"
              bordered={false}
              style={{
                margin: 0,

                borderRadius: 5,

                fontSize: 11,

                padding: '2px 7px',

                maxWidth: 150,

                overflow: 'hidden',

                textOverflow: 'ellipsis',

                whiteSpace: 'nowrap',
              }}
            >
              {sprint.name}
            </Tag>
          </div>
        )}
      </div>

      {/* ==================================================
          BOTTOM SECTION
      ================================================== */}

      <div
        style={{
          borderTop:
            '1px solid #f0f0f0',

          paddingTop: 10,

          marginTop: 8,

          display: 'flex',

          alignItems: 'center',

          justifyContent:
            'space-between',

          gap: 8,
        }}
      >
        {/* LEFT */}

        <Space size={6}>
          {/* CURRENT USER */}

          <Avatar
            size={25}
            style={{
              backgroundColor: color,

              fontSize: 10,

              fontWeight: 600,
            }}
          >
            {avText()}
          </Avatar>

          {/* COMMENT COUNT */}

          <Avatar
            size={25}
            style={{
              backgroundColor: '#f5f5f5',

              color: '#999',

              fontSize: 10,

              fontWeight: 500,

              border:
                '1px solid #e8e8e8',
            }}
          >
            3
          </Avatar>

          {/* PRIORITY */}

          <Tag
            color={priorityColor}
            style={{
              margin: 0,

              borderRadius: 5,

              fontSize: 10,

              fontWeight: 500,

              padding: '2px 7px',
            }}
          >
            {priority}
          </Tag>
        </Space>

        {/* RIGHT */}

        <Space size={6}>
          {/* USER AVATAR */}

          {avatar ? (
            <Avatar
              size={25}
              src={avatar}
            />
          ) : null}

          {/* DELETE */}

          {status === 'Done' &&
            role === 'admin' && (
              <Button
                danger
                type="text"
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  remove(id)
                }}
                style={{
                  fontSize: 11,

                  padding: '0 6px',

                  height: 25,
                }}
              >
                Delete
              </Button>
            )}
        </Space>
      </div>
    </AntCard>
  )
}

export default Card