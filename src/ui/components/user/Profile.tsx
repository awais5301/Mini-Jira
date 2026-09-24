import { useEffect, useRef, useState } from 'react';

import {
  Avatar,
  Card,
  Typography,
  Input,
  Button,
  Space,
  Flex,
  Divider,
} from 'antd';

import {
  SettingOutlined,
  EditOutlined,
  SaveOutlined,
  UserOutlined,
  MailOutlined,
  LockOutlined,
} from '@ant-design/icons';

import { update } from '../../api/user.api';
import useMe from '../../hooks/useMe';

const Profile = () => {
  const {
    username,
    Email,
    avatar: userAvatar,
    userdata,
    setUserdata,
  } = useMe();

  const [avatar, setAvatar] = useState('');
  const [inputusername, setInputusername] = useState('');
  const [inputemail, setInputemail] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isLockedusername, setIsLockedusername] = useState(true);
  const [isLockedemail, setIsLockedemail] = useState(true);
  const [isLockedpassword, setIsLockedpassword] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (username) {
      setInputusername(username);
    }

    if (Email) {
      setInputemail(Email);
    }

    if (userAvatar) {
      setAvatar(userAvatar);
    }
  }, [username, Email, userAvatar]);

  const displayedAvatar = avatar || userAvatar;

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select an image');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Image size must be less than 2MB');
      return;
    }

    const reader = new FileReader();

    reader.onload = async () => {
      try {
        const image = reader.result as string;

        await update({
          Avatar: image,
        });

        setAvatar(image);

        if (userdata) {
          setUserdata({
            ...userdata,
            Avatar: image,
          });
        }
      } catch (error) {
        console.log(error);
        alert('Unable to update avatar');
      }
    };

    reader.readAsDataURL(file);

    e.target.value = '';
  };

  const handleusername = async () => {
    if (isLockedusername) {
      setIsLockedusername(false);
      return;
    }

    if (inputusername?.trim() === (username ?? '').trim()) {
      alert('Please change username');
      return;
    }

    const newUsername = inputusername?.trim();

    await update({
      Username: newUsername,
    });

    if (userdata) {
      setUserdata({
        ...userdata,
        Username: newUsername,
      });
    }

    setIsLockedusername(true);
  };

  const handleemail = async () => {
    if (isLockedemail) {
      setIsLockedemail(false);
      return;
    }

    if (inputemail?.trim() === (Email ?? '').trim()) {
      alert('Please change email');
      return;
    }

    const newEmail = inputemail?.trim();

    await update({
      Email: newEmail,
    });

    if (userdata) {
      setUserdata({
        ...userdata,
        Email: newEmail,
      });
    }

    setIsLockedemail(true);
  };

  const handlepassword = async () => {
    if (isLockedpassword) {
      setIsLockedpassword(false);
      return;
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert('Please fill all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('New password and confirm password do not match');
      return;
    }

    const passwordUpdate = {
      CurrentPassword: currentPassword,
      Password: newPassword,
    };

    await (update as unknown as (
      payload: typeof passwordUpdate,
    ) => Promise<unknown>)(passwordUpdate);

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsLockedpassword(true);
  };

  return (
    <Card
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 12,
      }}
      styles={{
        header: {
          padding: '0 24px',
          minHeight: 64,
        },
        body: {
          padding: 24,
        },
      }}
      title={
        <Flex align="center" gap={10}>
          <SettingOutlined
            style={{
              fontSize: 18,
            }}
          />

          <div>
            <Typography.Title
              level={4}
              style={{
                margin: 0,
                fontSize: 18,
              }}
            >
              Profile Settings
            </Typography.Title>

            <Typography.Text
              type="secondary"
              style={{
                fontSize: 12,
                fontWeight: 400,
              }}
            >
              Manage your account information
            </Typography.Text>
          </div>
        </Flex>
      }
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <Card
          size="small"
          style={{
            width: '100%',
            borderRadius: 10,
            marginBottom: 24,
          }}
          styles={{
            body: {
              padding: '18px',
            },
          }}
        >
          <Flex
            align="center"
            justify="space-between"
            gap={20}
          >
            <Flex align="center" gap={16}>
              <Avatar
                size={72}
                src={displayedAvatar}
                icon={
                  !displayedAvatar ? (
                    <UserOutlined />
                  ) : undefined
                }
              />

              <div>
                <Typography.Text
                  strong
                  style={{
                    display: 'block',
                    fontSize: 16,
                  }}
                >
                  Profile Photo
                </Typography.Text>

                <Typography.Text
                  type="secondary"
                  style={{
                    display: 'block',
                    marginTop: 3,
                    fontSize: 12,
                  }}
                >
                  Upload a profile picture
                </Typography.Text>

                <Button
                  size="small"
                  icon={<EditOutlined />}
                  onClick={handleAvatarClick}
                  style={{
                    marginTop: 10,
                  }}
                >
                  Change Avatar
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  style={{
                    display: 'none',
                  }}
                />
              </div>
            </Flex>
          </Flex>
        </Card>

        <Flex
          align="stretch"
          justify="space-between"
          gap={32}
          wrap="wrap"
          style={{
            width: '100%',
          }}
        >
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
              Account Information
            </Typography.Title>

            <Space
              orientation="vertical"
              size={12}
              style={{
                width: '100%',
              }}
            >
              <Card
                size="small"
                style={{
                  width: '100%',
                  borderRadius: 10,
                }}
                styles={{
                  body: {
                    padding: '16px 18px',
                  },
                }}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={20}
                >
                  <Flex
                    align="center"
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
                        background: '#f0f5ff',
                        flexShrink: 0,
                      }}
                    >
                      <UserOutlined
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
                        Username
                      </Typography.Text>

                      <Input
                        size="middle"
                        prefix={<UserOutlined />}
                        value={inputusername}
                        onChange={(e) =>
                          setInputusername(e.target.value)
                        }
                        disabled={isLockedusername}
                        placeholder="Enter username"
                        style={{
                          width: '100%',
                          marginTop: 6,
                        }}
                      />
                    </div>
                  </Flex>

                  <Button
                    type={
                      isLockedusername
                        ? 'default'
                        : 'primary'
                    }
                    icon={
                      isLockedusername ? (
                        <EditOutlined />
                      ) : (
                        <SaveOutlined />
                      )
                    }
                    onClick={handleusername}
                  >
                    {isLockedusername ? 'Edit' : 'Save'}
                  </Button>
                </Flex>
              </Card>

              <Card
                size="small"
                style={{
                  width: '100%',
                  borderRadius: 10,
                }}
                styles={{
                  body: {
                    padding: '16px 18px',
                  },
                }}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={20}
                >
                  <Flex
                    align="center"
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
                        background: '#f6ffed',
                        flexShrink: 0,
                      }}
                    >
                      <MailOutlined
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
                        Email Address
                      </Typography.Text>

                      <Input
                        size="middle"
                        prefix={<MailOutlined />}
                        value={inputemail}
                        onChange={(e) =>
                          setInputemail(e.target.value)
                        }
                        disabled={isLockedemail}
                        placeholder="Enter email"
                        style={{
                          width: '100%',
                          marginTop: 6,
                        }}
                      />
                    </div>
                  </Flex>

                  <Button
                    type={
                      isLockedemail
                        ? 'default'
                        : 'primary'
                    }
                    icon={
                      isLockedemail ? (
                        <EditOutlined />
                      ) : (
                        <SaveOutlined />
                      )
                    }
                    onClick={handleemail}
                  >
                    {isLockedemail ? 'Edit' : 'Save'}
                  </Button>
                </Flex>
              </Card>
            </Space>
          </div>

          <Divider
            type="vertical"
            style={{
              height: 'auto',
              minHeight: 230,
              margin: 0,
            }}
          />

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
                      Update your password to keep your
                      account secure.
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
                        onChange={(e) =>
                          setCurrentPassword(
                            e.target.value,
                          )
                        }
                        disabled={isLockedpassword}
                        placeholder="Current password"
                      />

                      <Input.Password
                        size="middle"
                        prefix={<LockOutlined />}
                        value={newPassword}
                        onChange={(e) =>
                          setNewPassword(
                            e.target.value,
                          )
                        }
                        disabled={isLockedpassword}
                        placeholder="New password"
                      />

                      <Input.Password
                        size="middle"
                        prefix={<LockOutlined />}
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(
                            e.target.value,
                          )
                        }
                        disabled={isLockedpassword}
                        placeholder="Confirm new password"
                      />
                    </Space>
                  </div>
                </Flex>

                <Button
                  type={
                    isLockedpassword
                      ? 'default'
                      : 'primary'
                  }
                  icon={
                    isLockedpassword ? (
                      <EditOutlined />
                    ) : (
                      <SaveOutlined />
                    )
                  }
                  onClick={handlepassword}
                >
                  {isLockedpassword ? 'Edit' : 'Save'}
                </Button>
              </Flex>
            </Card>
          </div>
        </Flex>
      </div>
    </Card>
  );
};

export default Profile;