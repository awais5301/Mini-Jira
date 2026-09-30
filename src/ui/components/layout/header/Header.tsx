import { useEffect, useState } from 'react'

import {
  Input,
  Avatar,
  Typography,
  Card as AntCard,
  Empty,
} from 'antd'

import {
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons'

import { searchIssue } from '../../../api/issue.api'

import type { Issue } from '../../../types/issue'

import Tabs from './Tabs'
import useActive from '../../../hooks/useActivats'
import useMe from '../../../hooks/useMe'
import ProfileCard from './Card'

import { useNavigate } from '@tanstack/react-router'

const { Text, Paragraph } = Typography

const Header = () => {
  const [search, setSearch] = useState('')
  const [res, setRes] = useState<Issue[]>([])
  const [profileOpen, setProfileOpen] = useState(false)

  // ==========================================
  // CURRENT USER
  // ==========================================

  const { avatar, role } = useMe()

  const {
    activate,
    isActive,
  } = useActive('section1')

  const navigate = useNavigate()

  // ==========================================
  // SEARCH
  // ==========================================

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!search.trim()) {
        setRes([])
        return
      }

      try {
        const data = await searchIssue(search)
        setRes(data)
      } catch (error) {
        console.error('Search failed:', error)
        setRes([])
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [search])

  // ==========================================
  // OPEN ISSUE
  // ==========================================

  const openIssue = (id: string) => {
    setSearch('')
    setRes([])

    navigate({
      to: '/ticketdetails/$id',
      params: {
        id,
      },
    })
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <header
      className="
        sticky
        top-0
        z-50
        h-16
        w-full
        border-b
        border-gray-200
        bg-white
      "
    >
      <div
        className="
          flex
          h-full
          items-center
          justify-between
          px-6
        "
      >
        {/* ======================================
            LEFT SIDE
        ======================================= */}

        <div className="flex h-full items-center">
          <Tabs
            name="Board"
            active={isActive('section1')}
            onclick={() => activate('section1')}
          />
        </div>

        {/* ======================================
            RIGHT SIDE
        ======================================= */}

        <div className="flex items-center">

          {/* ====================================
              SEARCH
          ===================================== */}

          <div className="relative">
            <Input
              value={search}
              placeholder="Search issues..."
              allowClear
              prefix={
                <SearchOutlined
                  className="!text-gray-400"
                  style={{
                    fontSize: 15,
                  }}
                />
              }
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
                !h-9
                !w-[300px]
                !rounded-lg
                !border-gray-200
                !bg-gray-50
                !px-3
                !text-sm
                hover:!border-[#1677ff]
                focus:!border-[#1677ff]
                focus:!shadow-none
              "
            />

            {/* ==================================
                SEARCH RESULTS
            =================================== */}

            {search.trim() && (
              <div
                className="
                  absolute
                  right-0
                  top-[calc(100%+8px)]
                  z-[1000]
                  w-[360px]
                "
              >
                <AntCard
                  bordered={false}
                  styles={{
                    body: {
                      padding: 0,
                    },
                  }}
                  style={{
                    overflow: 'hidden',
                    border:
                      '1px solid #eaecf0',
                    borderRadius: 12,
                    boxShadow:
                      '0 12px 32px rgba(16,24,40,0.12)',
                  }}
                >
                  {/* SEARCH HEADER */}

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      border-b
                      border-gray-100
                      px-4
                      py-3
                    "
                  >
                    <Text
                      strong
                      className="
                        !text-sm
                        !text-gray-700
                      "
                    >
                      Search results
                    </Text>

                    {res.length > 0 && (
                      <Text
                        type="secondary"
                        className="!text-xs"
                      >
                        {res.length}{' '}
                        {res.length === 1
                          ? 'issue'
                          : 'issues'}
                      </Text>
                    )}
                  </div>

                  {/* SEARCH RESULTS */}

                  {res.length > 0 ? (
                    <div
                      className="
                        max-h-[380px]
                        overflow-y-auto
                      "
                    >
                      {res.map((issue) => (
                        <button
                          key={issue._id}
                          type="button"
                          onClick={() =>
                            openIssue(issue._id)
                          }
                          className="
                            group
                            block
                            w-full
                            border-b
                            border-gray-100
                            px-4
                            py-3
                            text-left
                            last:border-b-0
                            hover:bg-gray-50
                          "
                        >
                          <div
                            className="
                              mb-1
                              flex
                              items-center
                              gap-2
                            "
                          >
                            <span
                              className="
                                rounded
                                bg-gray-100
                                px-1.5
                                py-0.5
                                text-[10px]
                                font-semibold
                                text-gray-500
                              "
                            >
                              {issue.key}
                            </span>

                            <Text
                              type="secondary"
                              className="!text-[11px]"
                            >
                              {issue.status}
                            </Text>
                          </div>

                          <Text
                            strong
                            className="
                              block
                              truncate
                              !text-sm
                              !text-gray-700
                              group-hover:!text-[#1677ff]
                            "
                          >
                            {issue.title}
                          </Text>

                          {issue.description && (
                            <Paragraph
                              ellipsis={{
                                rows: 2,
                              }}
                              className="
                                !mb-0
                                !mt-1
                                !text-xs
                                !text-gray-500
                              "
                            >
                              {issue.description}
                            </Paragraph>
                          )}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-8">
                      <Empty
                        image={
                          Empty.PRESENTED_IMAGE_SIMPLE
                        }
                        imageStyle={{
                          height: 45,
                        }}
                        description={
                          <Text
                            type="secondary"
                            className="!text-xs"
                          >
                            No issues found
                          </Text>
                        }
                      />
                    </div>
                  )}
                </AntCard>
              </div>
            )}
          </div>

          {/* ====================================
              PROFILE
          ===================================== */}

          <div
            className="relative ml-4"
            onMouseEnter={() =>
              setProfileOpen(true)
            }
            onMouseLeave={() =>
              setProfileOpen(false)
            }
          >
            {/* AVATAR */}

            <div
              className="
                flex
                cursor-pointer
                items-center
                justify-center
                rounded-full
                p-1
                transition-all
                duration-150
                hover:bg-gray-100
              "
            >
              <div className="relative">
                <Avatar
                  src={avatar}
                  size={32}
                  icon={<UserOutlined />}
                />

                {/* ADMIN BADGE */}

                {role === 'admin' && (
                  <span
                    className="
                      absolute
                      -bottom-[7px]
                      left-1/2
                      -translate-x-1/2
                      whitespace-nowrap
                      rounded-md
                      border
                      border-white
                      bg-[#1677ff]
                      px-1.5
                      py-[1px]
                      text-[8px]
                      font-bold
                      leading-[11px]
                      tracking-wide
                      text-white
                      shadow-sm
                    "
                  >
                    ADMIN
                  </span>
                )}
              </div>
            </div>

            {/* ==================================
                PROFILE CARD
            =================================== */}

            {profileOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-[calc(100%+8px)]
                  z-[1001]
                "
              >
                <ProfileCard />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header