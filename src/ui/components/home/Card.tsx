import { useEffect, useState } from "react";

import { EditOutlined, EyeOutlined } from "@ant-design/icons";

import {
  Avatar,
  Button,
  Card as AntCard,
  Space,
  Tag,
  Typography,
} from "antd";

import useMe from "../../hooks/useMe";

import { useNavigate } from "@tanstack/react-router";

import type { Sprint } from "../../types/sprint";

import { getSprints } from "../../api/sprint.api";

const { Text, Paragraph } = Typography;

interface Props {
  Issuekey: string;
  id: string;
  title: string;
  description: string;
  remove: (id: string) => Promise<void>;
  status: string;
  priority: string;
  onEdit: (id: string) => void;
  sprint?: string;
  currentSprint?: string;
}

const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;
};

const Card = ({
  id,
  title,
  description,
  remove,
  status,
  priority,
  Issuekey,
  onEdit,
  sprint,
  currentSprint,
}: Props) => {
  const [sprints, setSprints] = useState<Sprint[]>([]);

  const loadSprints = async () => {
    try {
      const data = await getSprints();
      setSprints(data);
    } catch (error) {
      console.error("GET SPRINTS ERROR:", error);
    }
  };

  useEffect(() => {
    loadSprints();
  }, []);

  const [isDragging, setIsDragging] = useState(false);
  const [color] = useState(getRandomColor);

  const navigate = useNavigate();

  const priorityColor =
    priority === "High"
      ? "red"
      : priority === "Medium"
        ? "orange"
        : "green";

  const { role, avatar, username } = useMe();

  const avText = () => {
    if (!username) {
      return "";
    }

    const parts = username.trim().split(/\s+/);

    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }

    return (
      parts[0].charAt(0) +
      parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  };

  const sprintName = sprints.find(
    (item) => item._id === sprint
  )?.name;

  const showSprintName =
    sprintName && sprint !== currentSprint;

  return (
    <AntCard
      draggable
      hoverable
      onDragStart={(e) => {
        e.dataTransfer.setData("cardId", id);
        setIsDragging(true);
      }}
      onDragEnd={() => {
        setIsDragging(false);
      }}
      style={{
        width: "100%",
        height: 200,
        margin: 0,
        opacity: isDragging ? 0.7 : 1,
        transform: isDragging
          ? "rotate(2deg) scale(0.95)"
          : "rotate(0deg) scale(1)",
        transition: "all 0.2s ease",
        cursor: "grab",
      }}
      styles={{
        body: {
          height: "100%",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      }}
    >
      <Space
        orientation="vertical"
        size={8}
        style={{
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Text
            type="secondary"
            style={{
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            {Issuekey}
          </Text>

          {role === "admin" ? (
            <div>
              <Button
                type="text"
                onClick={() => onEdit(id)}
                icon={<EditOutlined />}
                style={{
                  padding: 4,
                }}
              />

              <Button
                type="text"
                onClick={() => {
                  navigate({
                    to: "/ticketdetails/$id",
                    params: {
                      id,
                    },
                  });
                }}
                icon={<EyeOutlined />}
                style={{
                  padding: 4,
                }}
              />
            </div>
          ) : (
            <Button
              type="text"
              onClick={() =>
                navigate({
                  to: "/ticketdetails/$id",
                  params: {
                    id,
                  },
                })
              }
              icon={<EyeOutlined />}
              style={{
                padding: 4,
              }}
            />
          )}
        </div>

        <Text
          strong
          style={{
            fontSize: 14,
            display: "block",
          }}
          className="truncate"
        >
          {title}
        </Text>

        <Paragraph
          ellipsis={{
            rows: 2,
          }}
          style={{
            margin: 0,
            fontSize: 13,
          }}
          className="truncate"
        >
          {description}
        </Paragraph>

        {showSprintName && (
          <div className="flex gap-2 items-center">
          <Text
            type="secondary"
            className="font-bold"
            style={{
              fontSize: 12,
            }}
          >
            Sprint
          </Text>
          <Text
            type="secondary"
            style={{
              fontSize: 11,
            }}
          >
            {sprintName}
          </Text>
          </div>
        )}
      </Space>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <Space size={6}>
          <Avatar
            size={24}
            style={{
              backgroundColor: color,
              fontSize: 11,
              fontWeight: 500,
            }}
          >
            {avText()}
          </Avatar>

          <Avatar
            size={24}
            style={{
              backgroundColor: "#f0f0f0",
              color: "#999",
              fontSize: 11,
            }}
          >
            3
          </Avatar>

          <Tag
            color={priorityColor}
            style={{
              margin: 0,
            }}
          >
            {priority}
          </Tag>
        </Space>

        <img
          className="w-5 rounded-full"
          src={avatar}
          alt=""
        />

        {status === "Done" && role === "admin" && (
          <Button
            type="primary"
            danger
            size="small"
            onClick={() => remove(id)}
          >
            Delete
          </Button>
        )}
      </div>
    </AntCard>
  );
};

export default Card;