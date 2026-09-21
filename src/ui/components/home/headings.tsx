import { useState } from 'react'
import { Button, Space, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { redirect } from '@tanstack/react-router'

import IssueCard from '../createissue/IssueCard'

interface HeadingsProps {
  onCreated: () => Promise<void>
}

const Headings = ({ onCreated }: HeadingsProps) => {
  const [showIssueCard, setShowIssueCard] = useState(false)
  const close = () => {
    setShowIssueCard(false)
    redirect({to: '/'})
  }

  return (
    <div style={{ padding: 'clamp(1rem, 2vw, 2rem)' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <Typography.Text
            strong
            style={{
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            Sprint
          </Typography.Text>

          <Typography.Text>
            Sep 8 - Sep 21
          </Typography.Text>
        </div>

        <Space size={20} align="center">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#3b82f6',
                color: 'white',
                fontSize: 12,
              }}
            >
              FM
            </div>

            <div
              style={{
                width: 28,
                height: 28,
                marginLeft: -8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#fb923c',
                color: 'white',
                fontSize: 12,
              }}
            >
              RH
            </div>

            <div
              style={{
                width: 28,
                height: 28,
                marginLeft: -8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#22c55e',
                color: 'white',
                fontSize: 12,
              }}
            >
              SA
            </div>

            <div
              style={{
                width: 28,
                height: 28,
                marginLeft: -8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#d1d5db',
                color: '#4b5563',
                fontSize: 12,
              }}
            >
              +2
            </div>
          </div>

          <Typography.Text
            style={{
              cursor: 'pointer',
              padding: '4px 10px',
              borderRadius: 20,
            }}
          >
            Filter
          </Typography.Text>

          <Button
            type="primary"
            shape="round"
            icon={<PlusOutlined />}
            onClick={() => setShowIssueCard(true)}
          >
            Create issue
          </Button>
        </Space>
      </div>

      {showIssueCard && (
        <IssueCard
          onClose={close}
          onCreated={onCreated}
        />
      )}
    </div>
  )


}

export default Headings