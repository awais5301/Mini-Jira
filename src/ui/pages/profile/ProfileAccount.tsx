
// import { useState } from 'react'
// import {
//   Button,
//   Card,
//   Divider,
//   Flex,
//   Input,
//   Space,
//   Typography,
// } from 'antd'
// import {
//   EditOutlined,
//   SaveOutlined,
//   UserOutlined,
//   MailOutlined,
//   LockOutlined,
// } from '@ant-design/icons'
// import { update } from '../../api/user.api'
// import { changePassword } from '../../api/issue.api'
// import useMe from '../../hooks/useMe'

// const { Text, Title } = Typography

// const ProfileAccountSection = () => {
//   const { username, Email, userdata, setUserdata } = useMe()

//   const [inputUsername, setInputUsername] = useState(username || '')
//   const [inputEmail, setInputEmail] = useState(Email || '')
//   const [currentPassword, setCurrentPassword] = useState('')
//   const [newPassword, setNewPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [editing, setEditing] = useState({
//     username: false,
//     email: false,
//     password: false,
//   })

//   const toggleEdit = (field: keyof typeof editing) => {
//     setEditing(prev => ({ ...prev, [field]: !prev[field] }))
//   }

//   const saveField = async (field: 'username' | 'email') => {
//     const value = field === 'username' ? inputUsername.trim() : inputEmail.trim()
//     const original = field === 'username' ? username : Email

//     if (!editing[field]) {
//       toggleEdit(field)
//       return
//     }

//     if (!value || value === (original || '').trim()) {
//       alert(!value ? 'Field cannot be empty' : `Please change ${field}`)
//       return
//     }

//     try {
//       await update(
//         field === 'username'
//           ? { Username: value }
//           : { Email: value },
//       )

//       if (userdata) {
//         setUserdata({
//           ...userdata,
//           ...(field === 'username'
//             ? { Username: value }
//             : { Email: value }),
//         })
//       }

//       toggleEdit(field)
//       alert(`${field === 'username' ? 'Username' : 'Email'} updated successfully`)
//     } catch (error) {
//       console.error(error)
//       alert(`Unable to update ${field}`)
//     }
//   }

//   const savePassword = async () => {
//     if (!editing.password) {
//       toggleEdit('password')
//       return
//     }

//     if (!currentPassword || !newPassword || !confirmPassword) {
//       alert('Please fill all password fields')
//       return
//     }

//     if (newPassword !== confirmPassword) {
//       alert('New password and confirm password do not match')
//       return
//     }

//     try {
//       await changePassword(currentPassword, newPassword)
//       alert('Password changed successfully')
//       setCurrentPassword('')
//       setNewPassword('')
//       setConfirmPassword('')
//       toggleEdit('password')
//     } catch (error) {
//       console.error(error)
//       alert('Unable to change password')
//     }
//   }

//   const fields = [
//     {
//       key: 'username' as const,
//       label: 'Username',
//       value: inputUsername,
//       setValue: setInputUsername,
//       icon: <UserOutlined />,
//       placeholder: 'Enter username',
//     },
//     {
//       key: 'email' as const,
//       label: 'Email Address',
//       value: inputEmail,
//       setValue: setInputEmail,
//       icon: <MailOutlined />,
//       placeholder: 'Enter email',
//     },
//   ]

//   return (
//     <Flex
//       align="stretch"
//       gap={32}
//       wrap="wrap"
//       style={{ width: '100%' }}
//     >
//       <div style={{ flex: '1 1 400px', minWidth: 0 }}>
//         <Title level={5} style={{ margin: '0 0 14px' }}>
//           Account Information
//         </Title>

//         <Space orientation="vertical" size={12} style={{ width: '100%' }}>
//           {fields.map(field => (
//             <Card
//               key={field.key}
//               size="small"
//               style={{ width: '100%', borderRadius: 10 }}
//               styles={{ body: { padding: '16px 18px' } }}
//             >
//               <Flex align="center" gap={16}>
//                 <Flex
//                   align="center"
//                   justify="center"
//                   style={{
//                     width: 38,
//                     height: 38,
//                     borderRadius: 8,
//                     background: field.key === 'username' ? '#f0f5ff' : '#f6ffed',
//                     flexShrink: 0,
//                   }}
//                 >
//                   {field.icon}
//                 </Flex>

//                 <div style={{ flex: 1, minWidth: 0 }}>
//                   <Text strong>{field.label}</Text>
//                   <Input
//                     prefix={field.icon}
//                     value={field.value}
//                     onChange={e => field.setValue(e.target.value)}
//                     disabled={!editing[field.key]}
//                     placeholder={field.placeholder}
//                     style={{ marginTop: 6 }}
//                   />
//                 </div>

//                 <Button
//                   type={editing[field.key] ? 'primary' : 'default'}
//                   icon={editing[field.key] ? <SaveOutlined /> : <EditOutlined />}
//                   onClick={() => saveField(field.key)}
//                 >
//                   {editing[field.key] ? 'Save' : 'Edit'}
//                 </Button>
//               </Flex>
//             </Card>
//           ))}
//         </Space>
//       </div>

//       <Divider
//         type="vertical"
//         style={{ height: 'auto', minHeight: 230, margin: 0 }}
//       />

//       <div style={{ flex: '1 1 320px', minWidth: 0 }}>
//         <Title level={5} style={{ margin: '0 0 14px' }}>
//           Account Security
//         </Title>

//         <Card
//           size="small"
//           style={{ width: '100%', borderRadius: 10 }}
//           styles={{ body: { padding: '16px 18px' } }}
//         >
//           <Flex align="center" justify="space-between" gap={12}>
//             <Flex align="center" gap={10}>
//               <LockOutlined style={{ fontSize: 18 }} />
//               <Text strong>Change Password</Text>
//             </Flex>

//             <Button
//               type={editing.password ? 'primary' : 'default'}
//               icon={editing.password ? <SaveOutlined /> : <EditOutlined />}
//               onClick={savePassword}
//             >
//               {editing.password ? 'Save' : 'Edit'}
//             </Button>
//           </Flex>

//           {editing.password && (
//             <Space
//               orientation="vertical"
//               size={12}
//               style={{ width: '100%', marginTop: 16 }}
//             >
//               <Input.Password
//                 prefix={<LockOutlined />}
//                 placeholder="Current password"
//                 value={currentPassword}
//                 onChange={e => setCurrentPassword(e.target.value)}
//               />

//               <Input.Password
//                 prefix={<LockOutlined />}
//                 placeholder="New password"
//                 value={newPassword}
//                 onChange={e => setNewPassword(e.target.value)}
//               />

//               <Input.Password
//                 prefix={<LockOutlined />}
//                 placeholder="Confirm new password"
//                 value={confirmPassword}
//                 onChange={e => setConfirmPassword(e.target.value)}
//               />
//             </Space>
//           )}
//         </Card>
//       </div>
//     </Flex>
//   )
// }

// export default ProfileAccountSection