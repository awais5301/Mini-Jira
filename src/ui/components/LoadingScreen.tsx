import { Flex, Spin, Typography } from 'antd'

const LoadingScreen = () => (
  <Flex
    vertical
    align="center"
    justify="center"
    gap={12}
    style={{ minHeight: '100vh', background: '#f7f8fa' }}
    role="status"
    aria-live="polite"
  >
    <Spin size="large" />
    <Typography.Text type="secondary">Loading...</Typography.Text>
  </Flex>
)

export default LoadingScreen