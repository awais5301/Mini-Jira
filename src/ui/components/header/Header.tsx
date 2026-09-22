import { Input, Avatar, Typography, Card as AntCard } from 'antd'
import type { GetProps } from 'antd'
import { AudioOutlined, UserOutlined } from '@ant-design/icons'
import { searchIssue } from '../../api/issue.api'
import type { Issue } from '../../types/issue'
import Tabs from './Tabs'
import useActive from '../../hooks/useActivats'
import useMe from '../../hooks/useMe'
import ProfileCard from '../user/Card'
import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

type SearchProps = GetProps<typeof Input.Search>

const { Search } = Input

const suffix = (
  <AudioOutlined
    style={{
      fontSize: 16,
      color: '#1677ff',
    }}
  />
)

const onSearch: SearchProps['onSearch'] = (value, _e, info) => {
  console.log(info?.source, value)
}

const Header = () => {
  const [search, setSearch] = useState('')
  const [res, setRes] = useState<Issue[]>([])
  const [profileOpen, setProfileOpen] = useState(false)

  const { avatar } = useMe()
  const { activate, isActive } = useActive('section1')
  const navigate = useNavigate()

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

  const openIssue = (id: string) => {
    setSearch('')

    navigate({
      to: '/ticketdetails/$id',
      params: {
        id,
      },
    })
  }

  return (
    <div className="flex h-16 items-center justify-between bg-white px-6">
      <div className="flex items-center gap-10">
        <Tabs
          name="Board"
          active={isActive('section1')}
          onclick={() => activate('section1')}
        />

        <Tabs
          name="Ticket Details"
          active={isActive('section2')}
          onclick={() => activate('section2')}
        />
      </div>

      <div className="flex items-center gap-5">
        <div className="relative">
          <Search
            placeholder="Search..."
            allowClear
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={onSearch}
            suffix={suffix}
            style={{
              width: 300,
            }}
          />

          {search.trim() && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-[1000] w-[400px]">
              <AntCard
                styles={{
                  body: {
                    padding: 0,
                  },
                }}
              >
                {res.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto">
                    {res.map((issue) => (
                      <div
                        key={issue._id}
                        onClick={() => openIssue(issue._id)}
                        className="cursor-pointer border-b border-gray-100 px-4 py-3 hover:bg-gray-50"
                      >
                        <Typography.Text strong>
                          {issue.title}
                        </Typography.Text>

                        <Typography.Paragraph
                          ellipsis={{ rows: 2 }}
                          className="!mb-0 !mt-1"
                        >
                          {issue.description}
                        </Typography.Paragraph>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-5 text-center">
                    <Typography.Text type="secondary">
                      No issues found
                    </Typography.Text>
                  </div>
                )}
              </AntCard>
            </div>
          )}
        </div>

        <div className="relative">
          <Avatar
            src={avatar}
            size={32}
            icon={<UserOutlined />}
            className="cursor-pointer"
            onClick={() => setProfileOpen((prev) => !prev)}
          />

          {profileOpen && (
            <div className="absolute right-0 top-full z-[1001] pt-2">
              <ProfileCard />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Header