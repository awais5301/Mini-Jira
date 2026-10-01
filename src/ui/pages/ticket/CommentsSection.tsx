import type { FormInstance } from 'antd'
import {
  Avatar,
  Button,
  Card,
  Divider,
  Empty,
  Form,
  Input,
  Typography,
} from 'antd'
import {
  CommentOutlined,
  SendOutlined,
  UserOutlined,
} from '@ant-design/icons'

const { Text, Title } = Typography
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

type CommentFormValues = {
  comment: string
}

type CommentsSectionProps = {
  comments: CommentItem[]
  defaultAvatar: string
  getTimeAgo: (date: string) => string
  form: FormInstance
  onSubmit: (values: CommentFormValues) => void | Promise<void>
}

const CommentsSection = ({
  comments,
  defaultAvatar,
  getTimeAgo,
  form,
  onSubmit,
}: CommentsSectionProps) => (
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
          {comments.length}
        </span>
      </div>

      {comments.length > 0 ? (
        <div>
          {comments.map((comment, index) => (
            <div key={comment._id} className="py-1">
              <div className="flex items-start gap-3">
                <Avatar
                  size={36}
                  src={
                    comment?.createdBy?.Avatar &&
                    comment.createdBy.Avatar.trim() !== ''
                      ? comment.createdBy.Avatar
                      : defaultAvatar
                  }
                  icon={<UserOutlined />}
                  className="shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <div className="
                    mb-1
                    flex
                    flex-wrap
                    items-center
                    gap-x-2
                    gap-y-0.5
                  ">
                    <Text strong className="!text-sm !text-gray-700">
                      {comment?.createdBy?.Username || 'User'}
                    </Text>

                    <Text type="secondary" className="!text-xs">
                      {comment?.createdAt
                        ? getTimeAgo(comment.createdAt)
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

              {index < comments.length - 1 && (
                <Divider className="!my-5" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-gray-200 py-8">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            imageStyle={{
              height: 45,
            }}
            description={
              <Text type="secondary" className="!text-sm">
                No comments yet
              </Text>
            }
          />
        </div>
      )}

      <Divider className="!my-6" />

      <Form form={form} onFinish={onSubmit}>
        <Form.Item
          name="comment"
          rules={[
            {
              required: true,
              message: 'Please enter a comment',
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
)

export default CommentsSection