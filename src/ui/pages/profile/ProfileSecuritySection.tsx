import { Button, Card, Flex, Input, Space, Typography } from 'antd';
import { EditOutlined, LockOutlined, SaveOutlined } from '@ant-design/icons';

type ProfileSecuritySectionProps = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  isLocked: boolean;
  onCurrentPasswordChange: (value: string) => void;
  onNewPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSaveOrEdit: () => void;
};

const ProfileSecuritySection = ({
  currentPassword,
  newPassword,
  confirmPassword,
  isLocked,
  onCurrentPasswordChange,
  onNewPasswordChange,
  onConfirmPasswordChange,
  onSaveOrEdit,
}: ProfileSecuritySectionProps) => (
  <div
    style={{
      flex: '1 1 480px',
      minWidth: 0,
    }}
  >
    <Typography.Title
      level={5}
      style={{
        margin: '0 0 14px',
      }}
    >
      Security
    </Typography.Title>

    <Card
      size="small"
      style={{
        width: '100%',
        borderRadius: 10,
      }}
      styles={{
        body: {
          padding: '18px',
        },
      }}
    >
      <Flex
        align="flex-start"
        justify="space-between"
        gap={20}
      >
        <Flex
          align="flex-start"
          gap={12}
          style={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <Flex
            align="center"
            justify="center"
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              background: '#fff7e6',
              flexShrink: 0,
            }}
          >
            <LockOutlined
              style={{
                fontSize: 17,
              }}
            />
          </Flex>

          <div
            style={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <Typography.Text strong>
              Change Password
            </Typography.Text>

            <Typography.Paragraph
              type="secondary"
              style={{
                margin: '3px 0 12px',
                fontSize: 12,
              }}
            >
              Update your password to keep your account secure.
            </Typography.Paragraph>

            <Space
              orientation="vertical"
              size={8}
              style={{
                width: '100%',
              }}
            >
              <Input.Password
                size="middle"
                prefix={<LockOutlined />}
                value={currentPassword}
                onChange={(event) =>
                  onCurrentPasswordChange(event.target.value)
                }
                disabled={isLocked}
                placeholder="Current password"
              />

              <Input.Password
                size="middle"
                prefix={<LockOutlined />}
                value={newPassword}
                onChange={(event) =>
                  onNewPasswordChange(event.target.value)
                }
                disabled={isLocked}
                placeholder="New password"
              />

              <Input.Password
                size="middle"
                prefix={<LockOutlined />}
                value={confirmPassword}
                onChange={(event) =>
                  onConfirmPasswordChange(event.target.value)
                }
                disabled={isLocked}
                placeholder="Confirm new password"
              />
            </Space>
          </div>
        </Flex>

        <Button
          type={isLocked ? 'default' : 'primary'}
          icon={isLocked ? <EditOutlined /> : <SaveOutlined />}
          onClick={onSaveOrEdit}
        >
          {isLocked ? 'Edit' : 'Save'}
        </Button>
      </Flex>
    </Card>
  </div>
);

export default ProfileSecuritySection;