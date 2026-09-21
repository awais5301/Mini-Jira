import { Modal, Button, Typography } from "antd";
const { Text } = Typography;
interface props {
  onClose: () => void;
  heading: string;
  description: string;
}
const ErrorMessage = ({ onClose, heading, description }: props) => {
  return (
    <div>
      <Modal
        open
        onCancel={onClose}
        footer={null}
        width={450}
        centered
        closable={false}
      >
        <div
          style={{
            padding: 32,
            textAlign: "center",
          }}
        >
          <Text
            strong
            style={{
              display: "block",
              fontSize: 20,
              marginBottom: 8,
            }}
          >
            {heading}
          </Text>

          <Text type="secondary">{description} </Text>

          <div style={{ marginTop: 24 }}>
            <Button type="primary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ErrorMessage;
