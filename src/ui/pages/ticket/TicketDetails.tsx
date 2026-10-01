import { useNavigate, useParams } from '@tanstack/react-router'

import { getIssueById } from '../../api/issue.api'

import type { Issue } from '../../types/issue'

import {
  Button,
  Card,
  Divider,
  Form,
  Tag,
  Typography,
} from 'antd'

import {
  ArrowLeftOutlined,
  EditOutlined,
  FileTextOutlined,
} from '@ant-design/icons'

import { useEffect, useState } from 'react'

import useMe from '../../hooks/useMe'

import IssueCard from '../../components/Forms/CreateIssue'

import {
  getComments,
  postComment,
} from '../../api/comments.api'

import defaultAvatar from '../../assets/default-avatar.avif'
import CommentsSection from './CommentsSection'
import IssueDetailsCard from './IssueDetailsCard'

const {
  Title,
  Text,
  Paragraph,
} = Typography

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

      <IssueDetailsCard
        status={issue?.status}
        priority={issue?.priority}
        type={issue?.type}
        assigneeAvatar={assigneeAvatar}
        assigneeName={assigneeName}
        epic={issue?.epic}
        createdByAvatar={createdByAvatar}
        createdByName={createdByName}
      />

      <CommentsSection
        comments={commentsList}
        defaultAvatar={defaultAvatar}
        getTimeAgo={getTimeAgo}
        form={form}
        onSubmit={handlecommet}
      />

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