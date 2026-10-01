import {
  Avatar,
  Card,
  Space,
  Tag,
  Typography,
} from 'antd'

import {
  BugOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons'

import type { Issue } from '../../types/issue'

const { Title, Text } = Typography

type IssueDetailsCardProps = {
  status: Issue['status'] | undefined
  priority: Issue['priority'] | undefined
  type: Issue['type'] | undefined
  assigneeAvatar: string
  assigneeName: string
  epic: string | undefined
  createdByAvatar: string
  createdByName: string
}

const IssueDetailsCard = ({
  status,
  priority,
  type,
  assigneeAvatar,
  assigneeName,
  epic,
  createdByAvatar,
  createdByName,
}: IssueDetailsCardProps) => (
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
            icon={<ClockCircleOutlined />}
            className="
              !mr-0
              !rounded-md
              !px-2.5
              !py-1
            "
          >
            {status}
          </Tag>
        </div>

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
            {priority}
          </Tag>
        </div>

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
              {type}
            </Text>
          </Space>
        </div>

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
              {assigneeName || 'Unassigned'}
            </Text>
          </div>
        </div>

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
            {epic || 'None'}
          </Tag>
        </div>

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
)

export default IssueDetailsCard