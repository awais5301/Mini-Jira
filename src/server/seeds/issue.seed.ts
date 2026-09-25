import mongoose from "mongoose";
import Issue from "../modules/issues/issue.model.js";
import Comment from "../modules/comments/comments.model.js";
import User from "../modules/users/user.model.js";
import Sprint from "../modules/sprints/sprint.models.js";

const seedData = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Jira-app");

    const users = await User.find();

    if (users.length === 0) {
      console.log("No users found. Please create users first.");
      return;
    }

    console.log(`Found ${users.length} users`);

    const admin = users.find((user) => user.role === "admin") || users[0];

    const sprintsData = [
      {
        name: "Sprint 1",
        startDate: new Date("2026-09-01"),
        enddate: new Date("2026-09-14"),
        status: "Completed",
      },
      {
        name: "Sprint 2",
        startDate: new Date("2026-09-15"),
        enddate: new Date("2026-09-28"),
        status: "Active",
      },
      {
        name: "Sprint 3",
        startDate: new Date("2026-09-29"),
        enddate: new Date("2026-10-12"),
        status: "Planned",
      },
    ];

    const sprints: Record<string, any> = {};

    for (const sprintData of sprintsData) {
      let sprint = await Sprint.findOne({
        name: sprintData.name,
      });

      if (!sprint) {
        sprint = await Sprint.create({
          name: sprintData.name,
          startDate: sprintData.startDate,
          enddate: sprintData.enddate,
          status: sprintData.status,
          createdBy: admin._id,
        });

        console.log(`Created sprint: ${sprint.name}`);
      }

      sprints[sprintData.name] = sprint;
    }

    const issues = [
      {
        key: "AUTH-001",
        title: "Set up JWT refresh token rotation on login flow",
        description:
          "Implement refresh token rotation for authentication.",
        status: "To Do",
        type: "Task",
        storyPoints: 5,
        priority: "Medium",
        assigneeIndex: 0,
        createdByIndex: 0,
        epic: "Authentication",
        sprint: "Sprint 2",
        comments: [
          "Refresh token rotation should happen after every successful login.",
          "The previous refresh token should be invalidated.",
        ],
      },
      {
        key: "BOARD-001",
        title: "Card drag-and-drop breaks when a column is empty",
        description:
          "Fix drag and drop behavior for empty columns.",
        status: "To Do",
        type: "Bug",
        storyPoints: 3,
        priority: "High",
        assigneeIndex: 1,
        createdByIndex: 0,
        epic: "Board",
        sprint: "Sprint 2",
        comments: [
          "This issue happens when the destination column has no cards.",
          "Drag and drop logic needs to handle empty columns.",
        ],
      },
      {
        key: "BOARD-002",
        title: "Design empty state for boards with no cards",
        description:
          "Create an empty state for boards without issues.",
        status: "In Progress",
        type: "Story",
        storyPoints: 2,
        priority: "Low",
        assigneeIndex: 2,
        createdByIndex: 1,
        epic: "Board",
        sprint: "Sprint 2",
        comments: [
          "The empty state should clearly tell users that there are no cards.",
          "We can add a button to create the first issue.",
        ],
      },
      {
        key: "AUTH-002",
        title: "Add email verification during signup",
        description:
          "Send an OTP to the user's email and verify the account.",
        status: "In Progress",
        type: "Story",
        storyPoints: 5,
        priority: "High",
        assigneeIndex: 3,
        createdByIndex: 0,
        epic: "Authentication",
        sprint: "Sprint 2",
        comments: [
          "OTP should be sent immediately after signup.",
          "The verification code should expire after a limited time.",
        ],
      },
      {
        key: "BOARD-003",
        title: "Improve issue search",
        description:
          "Allow users to search issues by title and description.",
        status: "Done",
        type: "Task",
        storyPoints: 3,
        priority: "Medium",
        assigneeIndex: 4,
        createdByIndex: 0,
        epic: "Board",
        sprint: "Sprint 1",
        comments: [
          "Search should match both title and description.",
          "Search results should open the issue details page.",
        ],
      },
      {
        key: "USER-001",
        title: "Create user management page",
        description:
          "Allow administrators to manage users and their roles.",
        status: "Done",
        type: "Task",
        storyPoints: 5,
        priority: "High",
        assigneeIndex: 5,
        createdByIndex: 0,
        epic: "User Management",
        sprint: "Sprint 1",
        comments: [
          "Only administrators should access user management.",
          "Admins should be able to change user roles.",
        ],
      },
      {
        key: "USER-002",
        title: "Add profile avatar upload",
        description:
          "Allow users to upload and update their profile avatar.",
        status: "In Review",
        type: "Story",
        storyPoints: 3,
        priority: "Low",
        assigneeIndex: 6,
        createdByIndex: 0,
        epic: "User Management",
        sprint: "Sprint 2",
        comments: [
          "Avatar should be saved in the database.",
          "The updated avatar should appear in the header.",
        ],
      },
      {
        key: "AUTH-003",
        title: "Protect private routes",
        description:
          "Prevent unauthenticated users from accessing protected pages.",
        status: "Done",
        type: "Task",
        storyPoints: 3,
        priority: "High",
        assigneeIndex: 7,
        createdByIndex: 0,
        epic: "Authentication",
        sprint: "Sprint 1",
        comments: [
          "Protected routes should redirect unauthenticated users.",
          "Authenticated users should be able to access the board.",
        ],
      },
    ];

    for (const issueData of issues) {
      const existingIssue = await Issue.findOne({
        key: issueData.key,
      });

      if (existingIssue) {
        console.log(`Issue already exists: ${issueData.key}`);
        continue;
      }

      const assignee = users[issueData.assigneeIndex % users.length];
      const createdBy = users[issueData.createdByIndex % users.length];

      const issue = await Issue.create({
        key: issueData.key,
        title: issueData.title,
        description: issueData.description,
        status: issueData.status,
        type: issueData.type,
        storyPoints: issueData.storyPoints,
        priority: issueData.priority,
        assignee: assignee._id,
        epic: issueData.epic,
        createdBy: createdBy._id,
        sprint: sprints[issueData.sprint]._id,
      });

      console.log(
        `Created issue: ${issue.key} | Assignee: ${assignee.Username} | Created By: ${createdBy.Username}`
      );

      for (const commentText of issueData.comments) {
        await Comment.create({
          comment: commentText,
          createdBy: createdBy._id,
          issue: issue._id,
        });
      }

      console.log(`Added comments to: ${issue.key}`);
    }

    console.log("All users:");
    users.forEach((user) => {
      console.log(`${user.Username} | ${user.role}`);
    });

    console.log("Issues, comments and sprints seeded successfully");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Seed error:", error);
    await mongoose.connection.close();
  }
};

seedData();