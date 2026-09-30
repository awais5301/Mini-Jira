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
  Empty,
} from 'antd'

import {
  ArrowLeftOutlined,
  BugOutlined,
  ClockCircleOutlined,
  CommentOutlined,
  EditOutlined,
  FileTextOutlined,
  SendOutlined,
  UserOutlined,
} from '@ant-design/icons'

import { useEffect, useState } from 'react'

import useMe from '../../hooks/useMe'

import IssueCard from '../../components/Forms/CreateIssue'

import {
  getComments,
  postComment,
} from '../../api/comments.api'

import defaultAvatar from '../../assets/default-avatar.avif'

const {
  Title,
  Text,
  Paragraph,
} = Typography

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

  const [issue, setIssue] =
    useState<Issue | null>(null)

  const [edit, setEdit] =
    useState<string | null>(null)

  const [commentsList, setCommentsList] =
    useState<CommentItem[]>([])

  const [form] = Form.useForm()

  // ======================================================
  // EDIT
  // ======================================================

  const editbutton = (
    issueId: string,
  ) => {
    setEdit(issueId)
  }

  // ======================================================
  // TIME AGO
  // ======================================================

  const getTimeAgo = (
    date: string,
  ) => {
    const now = new Date().getTime()
    const created =
      new Date(date).getTime()

    const seconds = Math.floor(
      (now - created) / 1000,
    )

    const minutes = Math.floor(
      seconds / 60,
    )

    const hours = Math.floor(
      minutes / 60,
    )

    const days = Math.floor(
      hours / 24,
    )

    if (seconds < 60) {
      return 'just now'
    }

    if (minutes < 60) {
      return `${minutes} min${
        minutes !== 1 ? 's' : ''
      } ago`
    }

    if (hours < 24) {
      return `${hours} hour${
        hours !== 1 ? 's' : ''
      } ago`
    }

    if (days === 1) {
      return 'Yesterday'
    }

    return `${days} days ago`
  }

  // ======================================================
  // FETCH ISSUE
  // ======================================================

  useEffect(() => {
    const fetchIssue = async () => {
      try {
        const data =
          await getIssueById(id)

        setIssue(data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchIssue()
  }, [id])

  // ======================================================
  // FETCH COMMENTS
  // ======================================================

  const fetchComment = async (
    issueId: string,
  ) => {
    try {
      const data =
        await getComments(issueId)

      setCommentsList(
        data as CommentItem[],
      )
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchComment(id)
  }, [id])

  // ======================================================
  // ADD COMMENT
  // ======================================================

  const handlecommet = async (
    values: {
      comment: string
    },
  ) => {
    try {
      await postComment(
        id,
        values.comment,
      )

      await fetchComment(id)

      form.resetFields()
    } catch (error) {
      console.log(error)
    }
  }

  // ======================================================
  // AVATARS
  // ======================================================

  const assigneeAvatar =
    typeof issue?.assignee ===
      'object' &&
    issue.assignee?.Avatar
      ? issue.assignee.Avatar
      : defaultAvatar

  const createdByAvatar =
    typeof issue?.createdBy ===
      'object' &&
    issue.createdBy?.Avatar
      ? issue.createdBy.Avatar
      : defaultAvatar

  // ======================================================
  // USERNAMES
  // ======================================================

  const assigneeName =
    typeof issue?.assignee ===
    'object'
      ? String(
          issue.assignee?.Username ??
            '',
        )
      : String(
          issue?.assignee ?? '',
        )

  const createdByName =
    typeof issue?.createdBy ===
    'object'
      ? String(
          issue.createdBy?.Username ??
            '',
        )
      : String(
          issue?.createdBy ?? '',
        )

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">

      {/* ==================================================
          TOP BAR
      ================================================== */}

      <div className="mb-5 flex items-center justify-between">

        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() =>
            navigate({
              to: '/',
            })
          }
          className="
            !flex
            !items-center
            !gap-1
            !px-2
            !text-sm
            !text-gray-500
            hover:!bg-gray-100
            hover:!text-gray-800
          "
        >
          Back to Board
        </Button>

        {issue?.key && (
          <Tag
            color="blue"
            className="
              !mr-0
              !rounded-md
              !border-0
              !px-2.5
              !py-1
              !text-xs
              !font-semibold
            "
          >
            {issue.key}
          </Tag>
        )}
      </div>

      {/* ==================================================
          MAIN ISSUE CARD
      ================================================== */}

      <Card
        bordered={false}
        className="
          !mb-5
          !overflow-hidden
          !rounded-xl
          !border
          !border-gray-200
          !shadow-none
        "
        styles={{
          body: {
            padding: 0,
          },
        }}
      >

        {/* ISSUE HEADER */}

        <div className="px-5 py-5 sm:px-7 sm:py-6">

          <div className="flex items-start justify-between gap-4">

            <div className="min-w-0 flex-1">

              <div className="mb-2 flex items-center gap-2">

                <div className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-md
                  bg-blue-50
                  text-[#1677ff]
                ">
                  <FileTextOutlined />
                </div>

                <Text
                  type="secondary"
                  className="!text-xs !font-semibold"
                >
                  {issue?.key}
                </Text>

              </div>

              <Title
                level={2}
                className="
                  !mb-0
                  !text-xl
                  !font-semibold
                  !text-gray-800
                  sm:!text-2xl
                "
              >
                {issue?.title}
              </Title>

            </div>

            {role === 'admin' && (
              <Button
                icon={<EditOutlined />}
                onClick={() =>
                  editbutton(id)
                }
                className="
                  !flex
                  !items-center
                  !rounded-lg
                "
              >
                <span className="hidden sm:inline">
                  Edit
                </span>
              </Button>
            )}

          </div>

          <Divider className="!my-5" />

          {/* DESCRIPTION */}

          <div>

            <Text
              strong
              className="
                !mb-2
                !block
                !text-sm
                !text-gray-700
              "
            >
              Description
            </Text>

            {issue?.description ? (
              <Paragraph
                className="
                  !mb-0
                  !leading-7
                  !text-sm
                  !text-gray-500
                "
              >
                {issue.description}
              </Paragraph>
            ) : (
              <Text
                type="secondary"
                className="!text-sm"
              >
                No description provided.
              </Text>
            )}

          </div>

        </div>
      </Card>

      {/* ==================================================
          DETAILS
      ================================================== */}

      <Card
        bordered={false}
        className="
          !mb-5
          !rounded-xl
          !border
          !border-gray-200
          !shadow-none
        "
        styles={{
          body: {
            padding: 0,
          },
        }}
      >

        <div className="px-5 py-5 sm:px-7 sm:py-6">

          <div className="mb-5 flex items-center gap-2">

            <div className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              bg-gray-100
              text-gray-500
            ">
              <FileTextOutlined />
            </div>

            <Title
              level={4}
              className="
                !mb-0
                !text-base
                !font-semibold
                !text-gray-800
              "
            >
              Details
            </Title>

          </div>

          <div className="
            grid
            grid-cols-1
            gap-x-8
            gap-y-6
            sm:grid-cols-2
            lg:grid-cols-3
          ">

            {/* STATUS */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Status
              </Text>

              <Tag
                color="processing"
                icon={
                  <ClockCircleOutlined />
                }
                className="
                  !mr-0
                  !rounded-md
                  !px-2.5
                  !py-1
                "
              >
                {issue?.status}
              </Tag>
            </div>

            {/* PRIORITY */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Priority
              </Text>

              <Tag
                color="red"
                className="
                  !mr-0
                  !rounded-md
                  !px-2.5
                  !py-1
                "
              >
                {issue?.priority}
              </Tag>
            </div>

            {/* TYPE */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Type
              </Text>

              <Space size={7}>
                <BugOutlined className="!text-gray-500" />

                <Text className="!text-sm !text-gray-700">
                  {issue?.type}
                </Text>
              </Space>
            </div>

            {/* ASSIGNEE */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Assignee
              </Text>

              <div className="flex items-center gap-2">

                <Avatar
                  size={28}
                  src={assigneeAvatar}
                  icon={<UserOutlined />}
                />

                <Text
                  className="
                    !max-w-[180px]
                    !truncate
                    !text-sm
                    !text-gray-700
                  "
                >
                  {assigneeName ||
                    'Unassigned'}
                </Text>

              </div>
            </div>

            {/* EPIC */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Epic
              </Text>

              <Tag
                color="purple"
                className="
                  !mr-0
                  !rounded-md
                "
              >
                {issue?.epic || 'None'}
              </Tag>
            </div>

            {/* CREATED BY */}

            <div>
              <Text
                type="secondary"
                className="
                  !mb-2
                  !block
                  !text-xs
                  !font-medium
                "
              >
                Created By
              </Text>

              <div className="flex items-center gap-2">

                <Avatar
                  size={28}
                  src={createdByAvatar}
                  icon={<UserOutlined />}
                />

                <Text
                  className="
                    !max-w-[180px]
                    !truncate
                    !text-sm
                    !text-gray-700
                  "
                >
                  {createdByName}
                </Text>

              </div>
            </div>

          </div>

        </div>
      </Card>

      {/* ==================================================
          COMMENTS
      ================================================== */}

      <Card
        bordered={false}
        className="
          !rounded-xl
          !border
          !border-gray-200
          !shadow-none
        "
        styles={{
          body: {
            padding: 0,
          },
        }}
      >

        <div className="px-5 py-5 sm:px-7 sm:py-6">

          {/* COMMENT HEADER */}

          <div className="mb-5 flex items-center gap-2">

            <div className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              bg-blue-50
              text-[#1677ff]
            ">
              <CommentOutlined />
            </div>

            <Title
              level={4}
              className="
                !mb-0
                !text-base
                !font-semibold
                !text-gray-800
              "
            >
              Comments
            </Title>

            <span
              className="
                rounded-full
                bg-gray-100
                px-2
                py-0.5
                text-xs
                font-medium
                text-gray-500
              "
            >
              {commentsList.length}
            </span>

          </div>

          {/* COMMENTS LIST */}

          {commentsList.length > 0 ? (
            <div>

              {commentsList.map(
                (comment, index) => (
                  <div
                    key={comment._id}
                    className="py-1"
                  >

                    <div className="flex items-start gap-3">

                      {/* AVATAR */}

                      <Avatar
                        size={36}
                        src={
                          comment?.createdBy
                            ?.Avatar &&
                          comment.createdBy.Avatar.trim() !== ''
                            ? comment.createdBy.Avatar
                            : defaultAvatar
                        }
                        icon={
                          <UserOutlined />
                        }
                        className="shrink-0"
                      />

                      {/* CONTENT */}

                      <div className="min-w-0 flex-1">

                        <div className="
                          mb-1
                          flex
                          flex-wrap
                          items-center
                          gap-x-2
                          gap-y-0.5
                        ">

                          <Text
                            strong
                            className="!text-sm !text-gray-700"
                          >
                            {comment
                              ?.createdBy
                              ?.Username ||
                              'User'}
                          </Text>

                          <Text
                            type="secondary"
                            className="!text-xs"
                          >
                            {comment?.createdAt
                              ? getTimeAgo(
                                  comment.createdAt,
                                )
                              : ''}
                          </Text>

                        </div>

                        <Text
                          className="
                            !block
                            !text-sm
                            !leading-6
                            !text-gray-500
                          "
                        >
                          {comment.comment}
                        </Text>

                      </div>

                    </div>

                    {index <
                      commentsList.length -
                        1 && (
                      <Divider className="!my-5" />
                    )}

                  </div>
                ),
              )}

            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-gray-200 py-8">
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
                    className="!text-sm"
                  >
                    No comments yet
                  </Text>
                }
              />
            </div>
          )}

          {/* ==================================================
              ADD COMMENT
          ================================================== */}

          <Divider className="!my-6" />

          <Form
            form={form}
            onFinish={handlecommet}
          >

            <Form.Item
              name="comment"
              rules={[
                {
                  required: true,
                  message:
                    'Please enter a comment',
                },
              ]}
              className="!mb-3"
            >
              <TextArea
                placeholder="Add a comment..."
                autoSize={{
                  minRows: 3,
                  maxRows: 6,
                }}
                className="
                  !rounded-lg
                  !border-gray-200
                  !text-sm
                  hover:!border-[#1677ff]
                  focus:!border-[#1677ff]
                  focus:!shadow-none
                "
              />
            </Form.Item>

            <div className="flex justify-end">

              <Button
                type="primary"
                htmlType="submit"
                icon={<SendOutlined />}
                className="!rounded-lg"
              >
                Add Comment
              </Button>

            </div>

          </Form>

        </div>
      </Card>

      {/* ==================================================
          EDIT ISSUE MODAL
      ================================================== */}

      {edit && issue && (
        <IssueCard
          editIssue={issue}
          onClose={() => {
            setEdit(null)
          }}
          onCreated={async () => {
            try {
              const data =
                await getIssueById(id)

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