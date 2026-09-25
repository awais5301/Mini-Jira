import useMe from '../../../hooks/useMe'

import {
  Avatar,
  Button,
  Card as AntCard,
  Divider,
} from 'antd'

import {
  UserOutlined,
  LogoutOutlined,
  ProfileOutlined,
} from '@ant-design/icons'

import { useNavigate } from '@tanstack/react-router'

const Card = () => {
  const { avatar, username, Email , clearUser} = useMe()
  const navigate = useNavigate()

   const handleLogout = () => {
    localStorage.removeItem("token")
    clearUser()
    navigate({ to: "/" })
  }

  return (
    <AntCard
      styles={{
        body: {
          padding: 0,
        },
      }}
      className="w-64 shadow-lg"
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          <Avatar
            src={avatar}
            size={48}
            icon={<UserOutlined />}
          />

          <div className="min-w-0">
            <p className="font-semibold text-gray-800 truncate">
              {username}
            </p>

            <p className="text-sm text-gray-500 truncate">
              {Email}
            </p>
          </div>
        </div>
      </div>

      <Divider className="my-0" />

      <Button
        type="text"
        icon={<ProfileOutlined />}
        block
        className="h-11! text-left! rounded-none!"
        onClick={() => navigate({ to: '/profile' })}
      >
        Profile
      </Button>

      <Button
        type="text"
        danger
        icon={<LogoutOutlined />}
        block
        className="h-11! text-left! rounded-none!"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </AntCard>
  )
}

export default Card