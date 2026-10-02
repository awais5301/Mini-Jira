import { useEffect, useState } from 'react'
import { Card, Empty, Input, Spin, Typography } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useNavigate } from '@tanstack/react-router'
import { searchIssue } from '../../api/issue.api'
import type { Issue } from '../../types/issue'

const { Paragraph, Text } = Typography

const IssueSearch = () => {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const query = search.trim()
    if (!query) return

    let cancelled = false
    const timer = window.setTimeout(async () => {
      setLoading(true)
      try {
        const results = await searchIssue(query)
        if (!cancelled) setIssues(Array.isArray(results) ? results : [])
      } catch (error) {
        console.error('Search failed:', error)
        if (!cancelled) setIssues([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }, 400)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [search])

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setIssues([])
    setLoading(Boolean(value.trim()))
  }

  const openIssue = (id: string) => {
    setSearch('')
    setIssues([])
    navigate({ to: '/ticketdetails/$id', params: { id } })
  }

  return (
    <div className="relative w-full max-w-90">
      <Input
        value={search}
        placeholder="Search issues..."
        allowClear
        prefix={<SearchOutlined className="text-gray-400" />}
        onChange={(event) => handleSearchChange(event.target.value)}
        aria-label="Search issues"
      />
      {search.trim() && (
        <Card
          bordered={false}
          className="absolute right-0 top-[calc(100%+8px)] z-1000 w-[min(360px,calc(100vw-32px))] overflow-hidden shadow-xl"
          styles={{ body: { padding: 0 } }}
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <Text strong className="text-sm!">Search results</Text>
            {!loading && issues.length > 0 && (
              <Text type="secondary" className="text-xs!">
                {issues.length} {issues.length === 1 ? 'issue' : 'issues'}
              </Text>
            )}
          </div>
          {loading ? (
            <div className="flex justify-center px-4 py-8"><Spin /></div>
          ) : issues.length ? (
            <div className="max-h-95 overflow-y-auto">
              {issues.map((issue) => (
                <button
                  key={issue._id}
                  type="button"
                  onClick={() => openIssue(issue._id)}
                  className="block w-full border-b border-gray-100 px-4 py-3 text-left last:border-b-0 hover:bg-gray-50"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-500">
                      {issue.key}
                    </span>
                    <Text type="secondary" className="text-[11px]!">{issue.status}</Text>
                  </div>
                  <Text strong className="block truncate text-sm! text-gray-700!">
                    {issue.title}
                  </Text>
                  {issue.description && (
                    <Paragraph ellipsis={{ rows: 2 }} className="mb-0! mt-1! text-xs! text-gray-500!">
                      {issue.description}
                    </Paragraph>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-6">
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                imageStyle={{ height: 45 }}
                description={<Text type="secondary" className="text-xs!">No issues found</Text>}
              />
            </div>
          )}
        </Card>
      )}
    </div>
  )
}

export default IssueSearch