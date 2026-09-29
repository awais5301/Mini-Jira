import mongoose from "mongoose";
import bcrypt from "bcrypt";

import User from "../modules/users/user.model.js";
import Issue from "../modules/issues/issue.model.js";
import Sprint from "../modules/sprints/sprint.models.js";

// ======================================================
// DATABASE
// ======================================================

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/Jira-app";

// ======================================================
// TOTAL DATA
// ======================================================

const TOTAL_USERS = 1000;
const ADMIN_COUNT = 10;

const TOTAL_SPRINTS = 13;
const TOTAL_ISSUES = 5000;
const TOTAL_COMMENTS = 8000;

// ======================================================
// DATE RANGE
// ======================================================

/*
  Current seed date:

  29 September 2026

  Previous 6 months:

  29 March 2026
  to
  29 September 2026
*/

const SEED_END_DATE =
  new Date("2026-09-29T23:59:59.999Z");

const SEED_START_DATE =
  new Date("2026-03-29T00:00:00.000Z");

// ======================================================
// TYPES
// ======================================================

type IssueStatus =
  | "To Do"
  | "In Progress"
  | "In Review"
  | "Done";

type IssueType =
  | "Task"
  | "Story"
  | "Bug";

type Priority =
  | "Low"
  | "Medium"
  | "High";

type SprintStatus =
  | "Planned"
  | "Active"
  | "Completed";

// ======================================================
// HELPERS
// ======================================================

const randomItem = <T>(
  array: T[]
): T => {
  return array[
    Math.floor(
      Math.random() * array.length
    )
  ];
};

// ------------------------------------------------------

const addDays = (
  date: Date,
  days: number
): Date => {
  const result = new Date(date);

  result.setUTCDate(
    result.getUTCDate() + days
  );

  return result;
};

// ------------------------------------------------------

const startOfDay = (
  date: Date
): Date => {
  const result = new Date(date);

  result.setUTCHours(
    0,
    0,
    0,
    0
  );

  return result;
};

// ------------------------------------------------------

const endOfDay = (
  date: Date
): Date => {
  const result = new Date(date);

  result.setUTCHours(
    23,
    59,
    59,
    999
  );

  return result;
};

// ------------------------------------------------------

const randomDate = (
  start: Date,
  end: Date
): Date => {
  const startTime =
    start.getTime();

  const endTime =
    end.getTime();

  if (
    endTime <= startTime
  ) {
    return new Date(start);
  }

  return new Date(
    startTime +
      Math.random() *
        (endTime - startTime)
  );
};

// ======================================================
// ISSUE DATA
// ======================================================

const issueStatuses: IssueStatus[] = [
  "To Do",
  "In Progress",
  "In Review",
  "Done",
];

const issueTypes: IssueType[] = [
  "Task",
  "Story",
  "Bug",
];

const priorities: Priority[] = [
  "Low",
  "Medium",
  "High",
];

const storyPoints = [
  1,
  2,
  3,
  5,
  8,
];

const epics = [
  "Authentication",
  "Board",
  "Ticket Experience",
  "Board & Cards",
  "Auth & Access",
  "User Management",
  "Sprint Management",
  "Dashboard",
  "Timeline",
  "Comments",
];

const commentTexts = [
  "Task is progressing well.",
  "Working on this task.",
  "This needs a small update.",
  "Implementation is in progress.",
  "Please review this task.",
  "Changes are ready for review.",
  "I have completed the required changes.",
  "This task has been tested.",
  "Looks good to me.",
  "Everything is working as expected.",
  "Added the required functionality.",
  "I will take care of this.",
  "The issue has been investigated.",
  "Testing is currently in progress.",
  "Ready for final review.",
];

// ======================================================
// SEED DATABASE
// ======================================================

const seedDatabase = async () => {
  try {
    // ==================================================
    // CONNECT
    // ==================================================

    await mongoose.connect(
      MONGO_URI
    );

    console.log(
      "MongoDB connected"
    );

    // ==================================================
    // NATIVE COLLECTIONS
    // ==================================================

    /*
      Comments native MongoDB collection se insert honge.

      Is se Mongoose Comment validation
      seed ko affect nahi karegi.
    */

    const db =
      mongoose.connection.db;

    if (!db) {
      throw new Error(
        "MongoDB database connection not available"
      );
    }

    const commentCollection =
      db.collection("comments");

    // ==================================================
    // DELETE OLD DATA
    // ==================================================

    console.log(
      "Deleting old data..."
    );

    await User.deleteMany({});
    await Issue.deleteMany({});
    await Sprint.deleteMany({});

    await commentCollection.deleteMany({});

    console.log(
      "Old users, issues, comments and sprints deleted"
    );

    // ==================================================
    // CREATE USERS
    // ==================================================

    console.log(
      "Creating users..."
    );

    const passwordHash =
      await bcrypt.hash(
        "Password123!",
        10
      );

    const userDocs: any[] = [];

    for (
      let i = 1;
      i <= TOTAL_USERS;
      i++
    ) {
      const isAdmin =
        i <= ADMIN_COUNT;

      userDocs.push({
        Username: isAdmin
          ? `admin${i}`
          : `user${i}`,

        Email: isAdmin
          ? `admin${i}@jira.com`
          : `user${i}@jira.com`,

        Password:
          passwordHash,

        role: isAdmin
          ? "admin"
          : "user",

        Avatar: "",

        /*
          EVERY USER VERIFIED
        */

        isVerified: true,

        verificationOtp:
          undefined,

        verificationOtpExpires:
          undefined,

        passwordResetOtp:
          undefined,

        passwordResetOtpExpires:
          undefined,

        passwordResetVerified:
          false,
      });
    }

    const users =
      await User.insertMany(
        userDocs
      );

    console.log(
      `${users.length} verified users created`
    );

    // ==================================================
    // ADMIN / NORMAL USERS
    // ==================================================

    const adminUsers =
      users.filter(
        (user) =>
          user.role === "admin"
      );

    const normalUsers =
      users.filter(
        (user) =>
          user.role === "user"
      );

    console.log(
      `Admins: ${adminUsers.length}`
    );

    console.log(
      `Normal users: ${normalUsers.length}`
    );

    // ==================================================
    // CREATE SPRINTS
    // ==================================================

    console.log(
      "Creating sprints..."
    );

    const sprintDocs: any[] = [];

    /*
      Sprint 1:

      01 April 2026
      ->
      14 April 2026

      Every sprint = 14 days

      Sprint 13:

      16 September 2026
      ->
      29 September 2026
    */

    const firstSprintStart =
      new Date(
        "2026-04-01T00:00:00.000Z"
      );

    for (
      let i = 1;
      i <= TOTAL_SPRINTS;
      i++
    ) {
      const sprintStart =
        addDays(
          firstSprintStart,
          (i - 1) * 14
        );

      let sprintEnd =
        addDays(
          sprintStart,
          13
        );

      /*
        Sprint 13 ends exactly
        on 29 September.
      */

      if (i === 13) {
        sprintEnd =
          new Date(
            "2026-09-29T23:59:59.999Z"
          );
      }

      let status: SprintStatus;

      if (i < 13) {
        status = "Completed";
      } else {
        status = "Active";
      }

      sprintDocs.push({
        name:
          `Sprint ${i}`,

        startDate:
          startOfDay(
            sprintStart
          ),

        /*
          IMPORTANT:

          Your Sprint schema field is:

          enddate

          lowercase d
        */

        enddate:
          endOfDay(
            sprintEnd
          ),

        status,

        createdBy:
          randomItem(
            adminUsers
          )._id,
      });
    }

    const sprints =
      await Sprint.insertMany(
        sprintDocs
      );

    console.log(
      `${sprints.length} sprints created`
    );

    // ==================================================
    // CREATE ISSUES
    // ==================================================

    console.log(
      "Creating issues..."
    );

    const issueDocs: any[] = [];

    for (
      let i = 1;
      i <= TOTAL_ISSUES;
      i++
    ) {
      // ----------------------------------------------
      // ISSUE KEY
      // ----------------------------------------------

      const key =
        `BOARD-${String(i).padStart(3, "0")}`;

      // ----------------------------------------------
      // RANDOM SPRINT
      // ----------------------------------------------

      const sprint =
        randomItem(
          sprints
        );

      const sprintStart =
        startOfDay(
          new Date(
            sprint.startDate
          )
        );

      const sprintEnd =
        endOfDay(
          new Date(
            sprint.enddate
          )
        );

      // ----------------------------------------------
      // RANDOM STATUS
      // ----------------------------------------------

      const status =
        randomItem(
          issueStatuses
        );

      // ----------------------------------------------
      // START DATE
      // ----------------------------------------------

      const startDate =
        randomDate(
          sprintStart,
          sprintEnd
        );

      // ----------------------------------------------
      // END DATE
      // ----------------------------------------------

      let endDate:
        | Date
        | null = null;

      /*
        DONE:

        startDate -> endDate

        Other statuses:

        endDate = null
      */

      if (
        status === "Done"
      ) {
        endDate =
          randomDate(
            startDate,
            sprintEnd
          );
      }

      // ----------------------------------------------
      // ASSIGNEE
      // ----------------------------------------------

      const assignee =
        randomItem(
          normalUsers
        );

      // ----------------------------------------------
      // CREATED BY
      // ----------------------------------------------

      const createdBy =
        randomItem(
          adminUsers
        );

      // ----------------------------------------------
      // ISSUE
      // ----------------------------------------------

      issueDocs.push({
        key,

        title:
          `${randomItem(issueTypes)} - ${randomItem(epics)} #${i}`,

        description:
          `This is a ${status} issue created for ${sprint.name}. This seeded ticket is used for testing the Jira project management application.`,

        status,

        type:
          randomItem(
            issueTypes
          ),

        storyPoints:
          randomItem(
            storyPoints
          ),

        priority:
          randomItem(
            priorities
          ),

        assignee:
          assignee._id,

        epic:
          randomItem(
            epics
          ),

        createdBy:
          createdBy._id,

        sprint:
          sprint._id,

        startDate,

        endDate,
      });
    }

    // ==================================================
    // INSERT ISSUES
    // ==================================================

    console.log(
      "Inserting issues..."
    );

    const issues =
      await Issue.insertMany(
        issueDocs
      );

    console.log(
      `${issues.length} issues created`
    );

    // ==================================================
    // CREATE COMMENTS
    // ==================================================

    console.log(
      "Creating comments..."
    );

    const commentDocs: any[] = [];

    for (
      let i = 0;
      i < TOTAL_COMMENTS;
      i++
    ) {
      // ----------------------------------------------
      // RANDOM ISSUE
      // ----------------------------------------------

      const issue =
        randomItem(
          issues
        );

      // ----------------------------------------------
      // RANDOM USER
      // ----------------------------------------------

      const user =
        randomItem(
          users
        );

      // ----------------------------------------------
      // ISSUE START
      // ----------------------------------------------

      const issueStart =
        new Date(
          issue.startDate
        );

      // ----------------------------------------------
      // COMMENT DATE
      // ----------------------------------------------

      /*
        Comment future mein nahi hoga.

        Maximum:
        29 September 2026
      */

      let commentEnd =
        new Date(
          SEED_END_DATE
        );

      /*
        Agar issue start date
        seed end se aage ho,
        to comment issue start par hoga.

        Normally aisa nahi hoga
        because all issues are inside
        sprint dates.
      */

      if (
        issueStart.getTime() >
        commentEnd.getTime()
      ) {
        commentEnd =
          new Date(
            issueStart
          );
      }

      const createdAt =
        randomDate(
          issueStart,
          commentEnd
        );

      // ----------------------------------------------
      // COMMENT DOCUMENT
      // ----------------------------------------------

      commentDocs.push({
        comment:
          randomItem(
            commentTexts
          ),

        createdBy:
          user._id,

        issue:
          issue._id,

        createdAt,

        updatedAt:
          createdAt,
      });
    }

    // ==================================================
    // VALIDATE COMMENTS
    // ==================================================

    console.log(
      "Validating comments..."
    );

    const invalidComments =
      commentDocs.filter(
        (item) =>
          !item.comment ||
          !item.createdBy ||
          !item.issue
      );

    if (
      invalidComments.length > 0
    ) {
      throw new Error(
        `${invalidComments.length} invalid comments found`
      );
    }

    console.log(
      "All comments contain required fields"
    );

    // ==================================================
    // INSERT COMMENTS
    // ==================================================

    /*
      VERY IMPORTANT:

      DON'T USE:

      comments.insertMany()

      DON'T USE:

      Comment.insertMany()

      ONLY NATIVE MONGODB:
    */

    await commentCollection.insertMany(
      commentDocs
    );

    console.log(
      `${commentDocs.length} comments created`
    );

    // ==================================================
    // DATABASE COUNTS
    // ==================================================

    const userCount =
      await User.countDocuments();

    const sprintCount =
      await Sprint.countDocuments();

    const issueCount =
      await Issue.countDocuments();

    const commentCount =
      await commentCollection.countDocuments();

    // ==================================================
    // USER VALIDATION
    // ==================================================

    const unverifiedUsers =
      await User.countDocuments({
        isVerified: {
          $ne: true,
        },
      });

    // ==================================================
    // ADMIN VALIDATION
    // ==================================================

    const adminCount =
      await User.countDocuments({
        role: "admin",
      });

    const normalUserCount =
      await User.countDocuments({
        role: "user",
      });

    // ==================================================
    // ISSUE DATE VALIDATION
    // ==================================================

    const allIssues =
      await Issue.find();

    let invalidDateIssues = 0;

    let doneIssues = 0;

    let unfinishedIssues = 0;

    let issuesOutsideSixMonths = 0;

    for (
      const issue of allIssues
    ) {
      // ----------------------------------------------
      // START DATE REQUIRED
      // ----------------------------------------------

      if (
        !issue.startDate
      ) {
        invalidDateIssues++;

        continue;
      }

      const issueStart =
        issue.startDate.getTime();

      // ----------------------------------------------
      // SIX MONTH DATE RANGE
      // ----------------------------------------------

      if (
        issueStart <
          SEED_START_DATE.getTime() ||
        issueStart >
          SEED_END_DATE.getTime()
      ) {
        issuesOutsideSixMonths++;
      }

      // ----------------------------------------------
      // DONE
      // ----------------------------------------------

      if (
        issue.status === "Done"
      ) {
        doneIssues++;

        /*
          Done MUST have endDate.
        */

        if (
          !issue.endDate
        ) {
          invalidDateIssues++;

          continue;
        }

        /*
          endDate cannot be
          before startDate.
        */

        if (
          issue.endDate.getTime() <
          issue.startDate.getTime()
        ) {
          invalidDateIssues++;
        }

        /*
          endDate cannot be
          after seed date.
        */

        if (
          issue.endDate.getTime() >
          SEED_END_DATE.getTime()
        ) {
          invalidDateIssues++;
        }
      }

      // ----------------------------------------------
      // NOT DONE
      // ----------------------------------------------

      else {
        unfinishedIssues++;

        /*
          Non-Done MUST have null endDate.
        */

        if (
          issue.endDate
        ) {
          invalidDateIssues++;
        }
      }
    }

    // ==================================================
    // COMMENT VALIDATION
    // ==================================================

    const commentsWithoutIssue =
      await commentCollection.countDocuments({
        issue: {
          $exists: false,
        },
      });

    const commentsWithoutText =
      await commentCollection.countDocuments({
        comment: {
          $exists: false,
        },
      });

    const commentsWithoutCreator =
      await commentCollection.countDocuments({
        createdBy: {
          $exists: false,
        },
      });

    // ==================================================
    // PRINT DATABASE COUNTS
    // ==================================================

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      "          DATABASE COUNTS"
    );

    console.log(
      "=========================================="
    );

    console.log(
      `Users: ${userCount}`
    );

    console.log(
      `Admins: ${adminCount}`
    );

    console.log(
      `Normal users: ${normalUserCount}`
    );

    console.log(
      `Sprints: ${sprintCount}`
    );

    console.log(
      `Issues: ${issueCount}`
    );

    console.log(
      `Comments: ${commentCount}`
    );

    console.log(
      `Unverified users: ${unverifiedUsers}`
    );

    // ==================================================
    // ISSUE DATE RESULTS
    // ==================================================

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      "          ISSUE DATE VALIDATION"
    );

    console.log(
      "=========================================="
    );

    console.log(
      `Done issues: ${doneIssues}`
    );

    console.log(
      `Unfinished issues: ${unfinishedIssues}`
    );

    console.log(
      `Invalid issue date records: ${invalidDateIssues}`
    );

    console.log(
      `Issues outside 6-month range: ${issuesOutsideSixMonths}`
    );

    // ==================================================
    // COMMENT RESULTS
    // ==================================================

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      "          COMMENT VALIDATION"
    );

    console.log(
      "=========================================="
    );

    console.log(
      `Comments without issue: ${commentsWithoutIssue}`
    );

    console.log(
      `Comments without text: ${commentsWithoutText}`
    );

    console.log(
      `Comments without creator: ${commentsWithoutCreator}`
    );

    // ==================================================
    // FINAL VALIDATION
    // ==================================================

    if (
      userCount !== TOTAL_USERS
    ) {
      throw new Error(
        "User count validation failed"
      );
    }

    if (
      adminCount !== ADMIN_COUNT
    ) {
      throw new Error(
        "Admin count validation failed"
      );
    }

    if (
      normalUserCount !==
      TOTAL_USERS - ADMIN_COUNT
    ) {
      throw new Error(
        "Normal user count validation failed"
      );
    }

    if (
      sprintCount !== TOTAL_SPRINTS
    ) {
      throw new Error(
        "Sprint count validation failed"
      );
    }

    if (
      issueCount !== TOTAL_ISSUES
    ) {
      throw new Error(
        "Issue count validation failed"
      );
    }

    if (
      commentCount !==
      TOTAL_COMMENTS
    ) {
      throw new Error(
        "Comment count validation failed"
      );
    }

    if (
      unverifiedUsers !== 0
    ) {
      throw new Error(
        "Some users are not verified"
      );
    }

    if (
      invalidDateIssues !== 0
    ) {
      throw new Error(
        "Issue date validation failed"
      );
    }

    if (
      issuesOutsideSixMonths !== 0
    ) {
      throw new Error(
        "Some issues are outside the 6-month date range"
      );
    }

    if (
      commentsWithoutIssue !== 0 ||
      commentsWithoutText !== 0 ||
      commentsWithoutCreator !== 0
    ) {
      throw new Error(
        "Comment validation failed"
      );
    }

    // ==================================================
    // SUCCESS
    // ==================================================

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      "       SEED COMPLETED SUCCESSFULLY"
    );

    console.log(
      "=========================================="
    );

    console.log("");

    console.log(
      "Seed summary:"
    );

    console.log(
      `✓ ${TOTAL_USERS} verified users`
    );

    console.log(
      `✓ ${ADMIN_COUNT} admins`
    );

    console.log(
      `✓ ${TOTAL_USERS - ADMIN_COUNT} normal users`
    );

    console.log(
      `✓ ${TOTAL_SPRINTS} sprints`
    );

    console.log(
      `✓ ${TOTAL_ISSUES} issues`
    );

    console.log(
      `✓ ${TOTAL_COMMENTS} comments`
    );

    console.log(
      "✓ Issue dates are valid"
    );

    console.log(
      "✓ All users are verified"
    );

    console.log(
      "✓ Data is inside the 6-month range"
    );

  } catch (error) {
    console.error(
      "SEED ERROR:",
      error
    );
  } finally {
    await mongoose.disconnect();

    console.log(
      "MongoDB disconnected"
    );
  }
};

// ======================================================
// RUN
// ======================================================

seedDatabase();