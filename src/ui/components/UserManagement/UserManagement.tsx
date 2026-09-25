import { useState } from 'react'

import {
  Avatar,
  Button,
  Card,
  Divider,
  Flex,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd'

import {
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  SettingOutlined,
  TeamOutlined,
  PlusOutlined,
} from '@ant-design/icons'

import useUsers from '../../hooks/useUsers'
import useMe from '../../hooks/useMe'
import { deleteuser, updateRole } from '../../api/admin.api'
import Signup from '../../pages/auth/signup'
import defaultAvatar from '../../assets/default-avatar.avif'

const UserManagement = () => {
  const { Email } = useMe()
  const { users, fetchUsers } = useUsers()
  const [showCreateUser, setShowCreateUser] = useState(false)

  const adminUsers = users.filter(
    (user) => user.role === 'admin',
  )

  const normalUsers = users.filter(
    (user) => user.role !== 'admin',
  )

  const handlePromoteDemote = async (id: string) => {
    try {
      const res = await updateRole(id)

      if (!res) {
        return alert('Unable to promote/Demote')
      }

      await fetchUsers()
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteuser(id)

      if (!res) {
        return alert('Unable to delete user')
      }

      await fetchUsers()
    } catch (error) {
      console.log(id)
      console.log(error)
      alert('Unable to delete user')
    }
  }

  const columns = [
    {
      title: 'User',
      key: 'user',
      render: (
        _: unknown,
        record: (typeof users)[number],
      ) => (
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
                record.Avatar &&
                record.Avatar.trim() !== ''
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
      render: (
        _: unknown,
        record: (typeof users)[number],
      ) => {
        const isCurrentUser =
          record.Email?.trim().toLowerCase() ===
          Email?.trim().toLowerCase()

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
                onClick={() =>
                  handlePromoteDemote(record._id)
                }
                type="text"
                icon={<ArrowDownOutlined />}
              >
                Demote
              </Button>
            ) : (
              <Button
                onClick={() =>
                  handlePromoteDemote(record._id)
                }
                type="text"
                icon={<ArrowUpOutlined />}
              >
                Promote
              </Button>
            )}

            {record.role !== 'admin' && (
              <Button
                onClick={() =>
                  handleDelete(record._id)
                }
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
    <>
      <Card
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 12,
        }}
        styles={{
          header: {
            padding: '0 24px',
            minHeight: 64,
          },
          body: {
            padding: 24,
          },
        }}
        title={
          <Flex
            align="center"
            justify="space-between"
          >
            <Flex align="center" gap={10}>
              <SettingOutlined
                style={{
                  fontSize: 18,
                }}
              />

              <div>
                <Typography.Title
                  level={4}
                  style={{
                    margin: 0,
                    fontSize: 18,
                  }}
                >
                  User Management
                </Typography.Title>

                <Typography.Text
                  type="secondary"
                  style={{
                    fontSize: 12,
                    fontWeight: 400,
                  }}
                >
                  Manage application users and their roles
                </Typography.Text>
              </div>
            </Flex>

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() =>
                setShowCreateUser(true)
              }
            >
              Create User
            </Button>
          </Flex>
        }
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1200,
            margin: '0 auto',
          }}
        >
          <Flex
            align="stretch"
            justify="space-between"
            gap={32}
            wrap="wrap"
            style={{
              width: '100%',
            }}
          >
            <div
              style={{
                flex: '1 1 480px',
                minWidth: 0,
              }}
            >
              <Typography.Title
                level={5}
                style={{
                  margin: '0 0 14px',
                }}
              >
                Users
              </Typography.Title>

              <Card
                size="small"
                style={{
                  width: '100%',
                  borderRadius: 10,
                }}
                styles={{
                  body: {
                    padding: '16px 18px',
                  },
                }}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={20}
                >
                  <Flex
                    align="center"
                    gap={12}
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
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
                      <TeamOutlined
                        style={{
                          fontSize: 17,
                          color: '#1677ff',
                        }}
                      />
                    </Flex>

                    <div>
                      <Typography.Text strong>
                        Total Users
                      </Typography.Text>

                      <br />

                      <Typography.Text
                        type="secondary"
                        style={{
                          fontSize: 12,
                        }}
                      >
                        {users.length} registered users
                      </Typography.Text>
                    </div>
                  </Flex>

                  <Typography.Text
                    strong
                    style={{
                      fontSize: 20,
                    }}
                  >
                    {users.length}
                  </Typography.Text>
                </Flex>
              </Card>
            </div>

            <Divider
              type="vertical"
              style={{
                height: 'auto',
                minHeight: 105,
                margin: 0,
              }}
            />

            <div
              style={{
                flex: '1 1 480px',
                minWidth: 0,
              }}
            >
              <Typography.Title
                level={5}
                style={{
                  margin: '0 0 14px',
                }}
              >
                Administration
              </Typography.Title>

              <Card
                size="small"
                style={{
                  width: '100%',
                  borderRadius: 10,
                }}
                styles={{
                  body: {
                    padding: '16px 18px',
                  },
                }}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={20}
                >
                  <Flex
                    align="center"
                    gap={12}
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Flex
                      align="center"
                      justify="center"
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 8,
                        background: '#fff7e6',
                        flexShrink: 0,
                      }}
                    >
                      <SettingOutlined
                        style={{
                          fontSize: 17,
                          color: '#fa8c16',
                        }}
                      />
                    </Flex>

                    <div>
                      <Typography.Text strong>
                        Admin Users
                      </Typography.Text>

                      <br />

                      <Typography.Text
                        type="secondary"
                        style={{
                          fontSize: 12,
                        }}
                      >
                        {adminUsers.length}{' '}
                        {adminUsers.length === 1
                          ? 'administrator'
                          : 'administrators'}
                      </Typography.Text>
                    </div>
                  </Flex>

                  <Tag
                    color="blue"
                    style={{
                      margin: 0,
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    ADMIN
                  </Tag>
                </Flex>
              </Card>
            </div>
          </Flex>

          <Divider
            style={{
              margin: '24px 0',
            }}
          />

          <Flex vertical gap={12}>
            <Flex
              align="center"
              justify="space-between"
            >
              <Typography.Title
                level={5}
                style={{
                  margin: 0,
                }}
              >
                Administrators
              </Typography.Title>

              <Typography.Text type="secondary">
                {adminUsers.length}{' '}
                {adminUsers.length === 1
                  ? 'administrator'
                  : 'administrators'}
              </Typography.Text>
            </Flex>

            <Table
              columns={columns}
              dataSource={adminUsers}
              rowKey="_id"
              pagination={false}
              size="middle"
              bordered
              style={{
                borderRadius: 10,
                overflow: 'hidden',
              }}
            />
          </Flex>

          <Divider
            style={{
              margin: '24px 0',
            }}
          />

          <Flex vertical gap={12}>
            <Flex
              align="center"
              justify="space-between"
            >
              <Typography.Title
                level={5}
                style={{
                  margin: 0,
                }}
              >
                Users
              </Typography.Title>

              <Typography.Text type="secondary">
                {normalUsers.length}{' '}
                {normalUsers.length === 1
                  ? 'user'
                  : 'users'}
              </Typography.Text>
            </Flex>

            <Table
              columns={columns}
              dataSource={normalUsers}
              rowKey="_id"
              pagination={false}
              size="middle"
              bordered
              style={{
                borderRadius: 10,
                overflow: 'hidden',
              }}
            />
          </Flex>
        </div>
      </Card>

      {showCreateUser && (
        <Signup
          mode="admin"
          onClose={() =>
            setShowCreateUser(false)
          }
          onCreated={fetchUsers}
        />
      )}
    </>
  )
}

export default UserManagement