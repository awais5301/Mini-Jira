import { useNavigate, useParams } from '@tanstack/react-router'
import { getIssueById } from '../../api/issue.api'
import type { Issue } from '../../types/issue'

import {
  Avatar,
  Button,
  Card,
  Divider,
  Form,
  Input,
  Space,
  Tag,
  Typography,
} from 'antd'

import {
  ArrowLeftOutlined,
  BugOutlined,
  ClockCircleOutlined,
  CommentOutlined,
  EditOutlined,
  FileTextOutlined,
  SendOutlined,
} from '@ant-design/icons'

import { useEffect, useState } from 'react'
import useMe from '../../hooks/useMe'
import IssueCard from '../../components/Forms/CreateIssue'
import { getComments, postComment } from '../../api/comments.api'
import defaultAvatar from '../../assets/default-avatar.avif'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

type CommentItem = {
  _id: string
  comment: string
  createdAt?: string
  createdBy?: {
    Avatar?: string
    Username?: string
  }
}

const TicketDetails = () => {
  const { id } = useParams({
    from: '/_protected/ticketdetails/$id',
  })

  const navigate = useNavigate()
  const { role } = useMe()

  const [issue, setIssue] = useState<Issue | null>(null)
  const [edit, setEdit] = useState<string | null>(null)
  const [commentsList, setCommentsList] = useState<CommentItem[]>([])
  const [form] = Form.useForm()

  const editbutton = (issueId: string) => {
    setEdit(issueId)
  }

  const getTimeAgo = (date: string) => {
    const now = new Date().getTime()
    const created = new Date(date).getTime()

    const seconds = Math.floor((now - created) / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (seconds < 60) {
      return 'just now'
    }

    if (minutes < 60) {
      return `${minutes} min${minutes !== 1 ? 's' : ''} ago`
    }

    if (hours < 24) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`
    }

    if (days === 1) {
      return 'Yesterday'
    }

    return `${days} days ago`
  }

  useEffect(() => {
    const fetchIssue = async () => {
      try {
        const data = await getIssueById(id)
        setIssue(data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchIssue()
  }, [id])

  const fetchComment = async (issueId: string) => {
    try {
      const data = await getComments(issueId)
      setCommentsList(data as CommentItem[])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchComment(id)
  }, [id])

  const handlecommet = async (values: { comment: string }) => {
    try {
      await postComment(id, values.comment)
      await fetchComment(id)
      form.resetFields()
    } catch (error) {
      console.log(error)
    }
  }

  const assigneeAvatar =
    typeof issue?.assignee === 'object' &&
    issue.assignee?.Avatar
      ? issue.assignee.Avatar
      : defaultAvatar

  const createdByAvatar =
    typeof issue?.createdBy === 'object' &&
    issue.createdBy?.Avatar
      ? issue.createdBy.Avatar
      : defaultAvatar

  return (
    <div
      style={{
        padding: 'clamp(1rem, 2vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
        }}
      >
        <Button
          onClick={() => {
            navigate({
              to: '/',
            })
          }}
          type="text"
          icon={<ArrowLeftOutlined />}
          style={{
            padding: 0,
            fontWeight: 500,
          }}
        >
          Back to Board
        </Button>

        <Tag
          color="blue"
          style={{
            margin: 0,
            fontSize: 13,
            padding: '4px 10px',
          }}
        >
          {issue?.key}
        </Tag>
      </div>

      <Card
        style={{
          borderRadius: 12,
          marginBottom: 20,
        }}
        styles={{
          body: {
            padding: 'clamp(1rem, 2vw, 2rem)',
          },
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <Space
              size={8}
              style={{
                marginBottom: 10,
              }}
            >
              <FileTextOutlined
                style={{
                  color: '#1677ff',
                  fontSize: 18,
                }}
              />

              <Text
                type="secondary"
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {issue?.key}
              </Text>
            </Space>

            <Title
              level={2}
              style={{
                margin: 0,
                fontSize: 'clamp(1.3rem, 2vw, 1.8rem)',
              }}
            >
              {issue?.title}
            </Title>
          </div>

          {role === 'admin' && (
            <Button
              icon={<EditOutlined />}
              type="default"
              onClick={() => editbutton(id)}
            >
              Edit
            </Button>
          )}
        </div>

        <Divider />

        <div>
          <Text
            strong
            style={{
              display: 'block',
              marginBottom: 10,
              fontSize: 15,
            }}
          >
            Description
          </Text>

          <Paragraph
            type="secondary"
            style={{
              margin: 0,
              lineHeight: 1.8,
              fontSize: 14,
            }}
          >
            {issue?.description}
          </Paragraph>
        </div>
      </Card>

      <Card
        style={{
          borderRadius: 12,
          marginBottom: 20,
        }}
        styles={{
          body: {
            padding: 'clamp(1rem, 2vw, 1.5rem)',
          },
        }}
      >
        <Title
          level={4}
          style={{
            marginTop: 0,
            marginBottom: 20,
          }}
        >
          Details
        </Title>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20,
          }}
        >
          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Status
            </Text>

            <Tag
              color="processing"
              icon={<ClockCircleOutlined />}
              style={{
                margin: 0,
                padding: '4px 10px',
              }}
            >
              {issue?.status}
            </Tag>
          </div>

          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Priority
            </Text>

            <Tag
              color="red"
              style={{
                margin: 0,
                padding: '4px 10px',
              }}
            >
              {issue?.priority}
            </Tag>
          </div>

          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Type
            </Text>

            <Space size={6}>
              <BugOutlined />
              <Text>{issue?.type}</Text>
            </Space>
          </div>

          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Assignee
            </Text>

            <Space size={8}>
              <Avatar
                size={28}
                src={assigneeAvatar}
              />

              <Text>
                {typeof issue?.assignee === 'object'
                  ? String(
                      issue.assignee?.Username ?? '',
                    )
                  : String(issue?.assignee ?? '')}
              </Text>
            </Space>
          </div>

          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Epic
            </Text>

            <Tag
              color="purple"
              style={{
                margin: 0,
              }}
            >
              {issue?.epic}
            </Tag>
          </div>

          <div>
            <Text
              type="secondary"
              style={{
                display: 'block',
                marginBottom: 7,
                fontSize: 12,
              }}
            >
              Created By
            </Text>

            <Space size={8}>
              <Avatar
                size={28}
                src={createdByAvatar}
              />

              <Text>
                {typeof issue?.createdBy === 'object'
                  ? String(
                      issue.createdBy?.Username ?? '',
                    )
                  : String(issue?.createdBy ?? '')}
              </Text>
            </Space>
          </div>
        </div>
      </Card>

      <Card
        style={{
          borderRadius: 12,
        }}
        styles={{
          body: {
            padding: 'clamp(1rem, 2vw, 1.5rem)',
          },
        }}
      >
        <Space
          size={8}
          style={{
            marginBottom: 20,
          }}
        >
          <CommentOutlined
            style={{
              color: '#1677ff',
              fontSize: 18,
            }}
          />

          <Title
            level={4}
            style={{
              margin: 0,
            }}
          >
            Comments
          </Title>

          <Tag
            style={{
              margin: 0,
            }}
          >
            {commentsList.length}
          </Tag>
        </Space>

        <Space
          orientation="vertical"
          size={20}
          style={{
            width: '100%',
          }}
        >
          {commentsList.map((comment) => (
            <div key={comment._id}>
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <Avatar
                  size={36}
                  src={
                    comment?.createdBy?.Avatar &&
                    comment.createdBy.Avatar.trim() !== ''
                      ? comment.createdBy.Avatar
                      : defaultAvatar
                  }
                  style={{
                    flexShrink: 0,
                  }}
                />

                <div
                  style={{
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 5,
                    }}
                  >
                    <Text strong>
                      {comment?.createdBy?.Username}
                    </Text>

                    <Text
                      type="secondary"
                      style={{
                        fontSize: 12,
                      }}
                    >
                      {comment?.createdAt
                        ? getTimeAgo(comment.createdAt)
                        : ''}
                    </Text>
                  </div>

                  <Text
                    type="secondary"
                    style={{
                      lineHeight: 1.7,
                      fontSize: 14,
                    }}
                  >
                    {comment.comment}
                  </Text>
                </div>
              </div>

              {comment._id !==
                commentsList[
                  commentsList.length - 1
                ]?._id && (
                <Divider
                  style={{
                    margin: '20px 0 0',
                  }}
                />
              )}
            </div>
          ))}
        </Space>

        <Divider />

        <Form
          form={form}
          onFinish={handlecommet}
        >
          <Form.Item
            name="comment"
            rules={[
              {
                required: true,
                message: 'Please enter a comment',
              },
            ]}
            style={{
              marginBottom: 12,
            }}
          >
            <TextArea
              placeholder="Add a comment..."
              autoSize={{
                minRows: 3,
                maxRows: 6,
              }}
            />
          </Form.Item>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <Button
              type="primary"
              htmlType="submit"
              icon={<SendOutlined />}
            >
              Add Comment
            </Button>
          </div>
        </Form>
      </Card>

      <div
        style={{
          marginTop: 16,
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      />

      {edit && issue && (
        <IssueCard
          editIssue={issue}
          onClose={() => {
            setEdit(null)
          }}
          onCreated={async () => {
            try {
              const data = await getIssueById(id)
              setIssue(data)
            } catch (error) {
              console.log(error)
            }

            setEdit(null)
          }}
        />
      )}
    </div>
  )
}

export default TicketDetails