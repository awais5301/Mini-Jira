import useMe from '../../../hooks/useMe'

import {
  Avatar,
  Button,
  Card as AntCard,
  Divider,
  Typography,
} from 'antd'

import {
  UserOutlined,
  LogoutOutlined,
  ProfileOutlined,
  RightOutlined,
} from '@ant-design/icons'

import { useNavigate } from '@tanstack/react-router'

const { Text } = Typography

const Card = () => {
  const {
    avatar,
    username,
    Email,
    clearUser,
  } = useMe()

  const navigate = useNavigate()

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout = () => {
    localStorage.removeItem('token')
    clearUser()

    navigate({
      to: '/',
    })
  }

  return (
    <AntCard
      bordered={false}
      styles={{
        body: {
          padding: 0,
        },
      }}
      className="w-[280px] overflow-hidden rounded-xl! border border-gray-200! shadow-[0_12px_32px_rgba(16,24,40,0.12)]"
    >
      {/* ==================================================
          USER INFO
      ================================================== */}

      <div className="bg-gray-50 px-4 py-4">
        <div className="flex items-center gap-3">
          {/* AVATAR */}

          <Avatar
            src={avatar}
            size={48}
            icon={<UserOutlined />}
            className="shrink-0 border-2 border-white shadow-sm"
          />

          {/* USER DETAILS */}

          <div className="min-w-0 flex-1">
            <Text
              strong
              className="block truncate !text-sm !text-gray-800"
            >
              {username || 'User'}
            </Text>

            <Text
              type="secondary"
              className="mt-0.5 block truncate !text-xs"
            >
              {Email || 'No email'}
            </Text>
          </div>
        </div>
      </div>

      <Divider className="my-0!" />

      {/* ==================================================
          PROFILE
      ================================================== */}

      <Button
        type="text"
        block
        icon={
          <ProfileOutlined
            className="!text-gray-500"
          />
        }
        className="
          group
          !flex
          !h-12
          !items-center
          !justify-start
          !gap-2
          !rounded-none
          !px-4
          !text-left
          !text-sm
          !text-gray-700
          hover:!bg-gray-50
          hover:!text-[#1677ff]
        "
        onClick={() =>
          navigate({
            to: '/profile',
          })
        }
      >
        <span className="flex flex-1 items-center justify-between">
          Profile

          <RightOutlined className="!text-[10px] !text-gray-400" />
        </span>
      </Button>

      <Divider className="my-0!" />

      {/* ==================================================
          LOGOUT
      ================================================== */}

      <Button
        type="text"
        danger
        block
        icon={<LogoutOutlined />}
        className="
          !flex
          !h-12
          !items-center
          !justify-start
          !gap-2
          !rounded-none
          !px-4
          !text-left
          !text-sm
          hover:!bg-red-50
        "
        onClick={handleLogout}
      >
        Logout
      </Button>
    </AntCard>
  )
}

export default Card