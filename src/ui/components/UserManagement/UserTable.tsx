import { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import {
  Avatar,
  Button,
  Flex,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd'
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DeleteOutlined,
} from '@ant-design/icons'

import defaultAvatar from '../../assets/default-avatar.avif'
import { avatarWithFallback } from '../../utils/avatar'
import type { usertype } from '../../types/user'

type UserTableProps = {
  users: usertype[]
  currentUserEmail?: string
  onPromoteDemote: (id: string) => void | Promise<void>
  onDelete: (id: string) => void | Promise<void>
}

const INITIAL_BATCH_SIZE =50

const UserTable = ({
  users,
  currentUserEmail,
  onPromoteDemote,
  onDelete,
}: UserTableProps) => {
  const usersKey = users.map((user) => user._id).join(':')
  const [batch, setBatch] = useState({
    usersKey: '',
    count: INITIAL_BATCH_SIZE,
  })
  const visibleCount =
    batch.usersKey === usersKey ? batch.count : INITIAL_BATCH_SIZE
  const visibleUsers = users.slice(0, visibleCount)

  const loadMore = () => {
    setBatch({
      usersKey,
      count: Math.min(visibleCount + INITIAL_BATCH_SIZE, users.length),
    })
  }

  const columns = [
    {
      title: 'User',
      key: 'user',
      render: (_: unknown, record: usertype) => (
        <Flex align="center" gap={12}>
          <Flex
            align="center"
            justify="center"
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              background: '#f0f5ff',
              flexShrink: 0,
            }}
          >
            <Avatar
              size={28}
              src={avatarWithFallback(record.Avatar, defaultAvatar)}
            />
          </Flex>
          <Flex
            vertical
            gap={2}
            style={{ minWidth: 0 }}
          >
            <Typography.Text strong>
              {record.Username}
            </Typography.Text>
            <Typography.Text
              type="secondary"
              style={{ fontSize: 12 }}
            >
              {record.Email}
            </Typography.Text>
          </Flex>
        </Flex>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      width: 130,
      render: (role: string) => (
        <Tag
          color={role === 'admin' ? 'blue' : 'default'}
          style={{
            margin: 0,
            borderRadius: 6,
            padding: '3px 9px',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {role.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 230,
      render: (_: unknown, record: usertype) => {
        const isCurrentUser =
          record.Email?.trim().toLowerCase() ===
          currentUserEmail?.trim().toLowerCase()

        if (isCurrentUser) {
          return (
            <Tag
              color="blue"
              style={{ margin: 0, borderRadius: 6 }}
            >
              Current User
            </Tag>
          )
        }

        return (
          <Space size={4}>
            {record.role === 'admin' ? (
              <Button
                onClick={() => onPromoteDemote(record._id)}
                type="text"
                icon={<ArrowDownOutlined />}
              >
                Demote
              </Button>
            ) : (
              <Button
                onClick={() => onPromoteDemote(record._id)}
                type="text"
                icon={<ArrowUpOutlined />}
              >
                Promote
              </Button>
            )}
            {record.role !== 'admin' && (
              <Button
                onClick={() => onDelete(record._id)}
                type="text"
                danger
                icon={<DeleteOutlined />}
              >
                Delete
              </Button>
            )}
          </Space>
        )
      },
    },
  ]

  return (
    <InfiniteScroll
      dataLength={visibleUsers.length}
      next={loadMore}
      hasMore={visibleUsers.length < users.length}
      loader={(
        <Typography.Text
          type="secondary"
          style={{ display: 'block', padding: 16, textAlign: 'center' }}
        >
          Loading more users...
        </Typography.Text>
      )}
      endMessage={
        users.length > INITIAL_BATCH_SIZE ? (
          <Typography.Text
            type="secondary"
            style={{ display: 'block', padding: 16, textAlign: 'center' }}
          >
            All users loaded
          </Typography.Text>
        ) : null
      }
    >
      <Table
        columns={columns}
        dataSource={visibleUsers}
        rowKey="_id"
        pagination={false}
        size="middle"
        bordered
        style={{
          borderRadius: 10,
          overflow: 'hidden',
        }}
      />
    </InfiniteScroll>
  )
}

export default UserTable
