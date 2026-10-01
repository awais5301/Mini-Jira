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
import type { usertype } from '../../types/user'

type UserTableProps = {
  users: usertype[]
  currentUserEmail?: string
  onPromoteDemote: (id: string) => void | Promise<void>
  onDelete: (id: string) => void | Promise<void>
}

const UserTable = ({
  users,
  currentUserEmail,
  onPromoteDemote,
  onDelete,
}: UserTableProps) => {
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
              src={
                record.Avatar && record.Avatar.trim() !== ''
                  ? record.Avatar
                  : defaultAvatar
              }
            />
          </Flex>

          <Flex
            vertical
            gap={2}
            style={{
              minWidth: 0,
            }}
          >
            <Typography.Text strong>
              {record.Username}
            </Typography.Text>

            <Typography.Text
              type="secondary"
              style={{
                fontSize: 12,
              }}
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
              style={{
                margin: 0,
                borderRadius: 6,
              }}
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
    <Table
      columns={columns}
      dataSource={users}
      rowKey="_id"
      pagination={false}
      size="middle"
      bordered
      style={{
        borderRadius: 10,
        overflow: 'hidden',
      }}
    />
  )
}

export default UserTable