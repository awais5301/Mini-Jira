import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

import User from '../modules/users/user.model.js'
import Project from '../modules/projects/projects.model.js'
import Issue from '../modules/issues/issue.model.js'
import Sprint from '../modules/sprints/sprint.models.js'

// ======================================================
// DATABASE
// ======================================================

const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb://127.0.0.1:27017/Jira-app'

// ======================================================
// TOTAL DATA
// ======================================================

const TOTAL_USERS = 200
const ADMIN_COUNT = 5

const TOTAL_PROJECTS = 5

const MIN_SPRINTS_PER_PROJECT = 2
const MAX_SPRINTS_PER_PROJECT = 3

// Reduced from 5000 to 1000
const TOTAL_ISSUES = 1000

const MIN_COMMENTS_PER_ISSUE = 1
const MAX_COMMENTS_PER_ISSUE = 2

// ======================================================
// DATE RANGE
// ======================================================

const SEED_START_DATE =
  new Date('2026-03-29T00:00:00.000Z')

const SEED_END_DATE =
  new Date('2026-09-29T23:59:59.999Z')

// ======================================================
// TYPES
// ======================================================

type IssueStatus =
  | 'To Do'
  | 'In Progress'
  | 'In Review'
  | 'Done'

type IssueType =
  | 'Task'
  | 'Story'
  | 'Bug'

type Priority =
  | 'Low'
  | 'Medium'
  | 'High'

type SprintStatus =
  | 'Planned'
  | 'Active'
  | 'Completed'

// ======================================================
// API SAMPLE DATA TYPES
// ======================================================

interface SampleTodo {
  userId: number
  id: number
  title: string
  completed: boolean
}

interface SamplePost {
  userId: number
  id: number
  title: string
  body: string
}

// ======================================================
// HELPERS
// ======================================================

const randomItem = <T>(array: T[]): T => {
  return array[
    Math.floor(
      Math.random() * array.length,
    )
  ]
}

// ------------------------------------------------------

const randomNumber = (
  min: number,
  max: number,
): number => {
  return (
    Math.floor(
      Math.random() * (max - min + 1),
    ) + min
  )
}

// ------------------------------------------------------

const addDays = (
  date: Date,
  days: number,
): Date => {
  const result = new Date(date)

  result.setUTCDate(
    result.getUTCDate() + days,
  )

  return result
}

// ------------------------------------------------------

const startOfDay = (
  date: Date,
): Date => {
  const result = new Date(date)

  result.setUTCHours(
    0,
    0,
    0,
    0,
  )

  return result
}

// ------------------------------------------------------

const endOfDay = (
  date: Date,
): Date => {
  const result = new Date(date)

  result.setUTCHours(
    23,
    59,
    59,
    999,
  )

  return result
}

// ------------------------------------------------------

const randomDate = (
  start: Date,
  end: Date,
): Date => {
  const startTime = start.getTime()
  const endTime = end.getTime()

  if (endTime <= startTime) {
    return new Date(start)
  }

  return new Date(
    startTime +
      Math.random() *
        (endTime - startTime),
  )
}

// ======================================================
// AVATAR
// ======================================================

const getAvatar = (
  username: string,
): string => {
  return `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(
    username,
  )}`
}

// ======================================================
// FETCH SAMPLE DATA FROM API
// ======================================================

const fetchSampleData = async () => {
  console.log('')
  console.log(
    '==========================================',
  )
  console.log(
    'FETCHING SAMPLE DATA FROM API',
  )
  console.log(
    '==========================================',
  )

  try {
    const [
      todosResponse,
      postsResponse,
    ] = await Promise.all([
      fetch(
        'https://jsonplaceholder.typicode.com/todos',
      ),
      fetch(
        'https://jsonplaceholder.typicode.com/posts',
      ),
    ])

    if (
      !todosResponse.ok ||
      !postsResponse.ok
    ) {
      throw new Error(
        'Sample API request failed',
      )
    }

    const todos =
      (await todosResponse.json()) as SampleTodo[]

    const posts =
      (await postsResponse.json()) as SamplePost[]

    console.log(
      `✓ ${todos.length} sample todos fetched`,
    )

    console.log(
      `✓ ${posts.length} sample posts fetched`,
    )

    return {
      todos,
      posts,
    }
  } catch (error) {
    console.log(
      'Could not fetch sample API data.',
    )

    console.log(
      'Using local fallback sample data instead.',
    )

    console.log(error)

    return {
      todos: [
        {
          userId: 1,
          id: 1,
          title:
            'Implement user authentication',
          completed: false,
        },
        {
          userId: 2,
          id: 2,
          title:
            'Create dashboard layout',
          completed: false,
        },
        {
          userId: 3,
          id: 3,
          title:
            'Improve project navigation',
          completed: true,
        },
        {
          userId: 4,
          id: 4,
          title:
            'Add issue filtering',
          completed: false,
        },
        {
          userId: 5,
          id: 5,
          title:
            'Fix ticket details page',
          completed: true,
        },
      ],

      posts: [
        {
          userId: 1,
          id: 1,
          title:
            'Authentication implementation',
          body:
            'Implement authentication and access control functionality for the application.',
        },
        {
          userId: 2,
          id: 2,
          title:
            'Dashboard improvements',
          body:
            'Improve the dashboard experience and provide better project visibility.',
        },
        {
          userId: 3,
          id: 3,
          title:
            'Project management workflow',
          body:
            'Improve project management and sprint workflow functionality.',
        },
      ],
    }
  }
}

// ======================================================
// ISSUE DATA
// ======================================================

const issueStatuses: IssueStatus[] = [
  'To Do',
  'In Progress',
  'In Review',
  'Done',
]

const issueTypes: IssueType[] = [
  'Task',
  'Story',
  'Bug',
]

const priorities: Priority[] = [
  'Low',
  'Medium',
  'High',
]

const storyPoints = [
  1,
  2,
  3,
  5,
  8,
]

// ======================================================
// EPICS
// ======================================================

const epics = [
  'Authentication',
  'Board',
  'Ticket Experience',
  'Board & Cards',
  'Auth & Access',
  'User Management',
  'Sprint Management',
  'Dashboard',
  'Timeline',
  'Comments',
]

// ======================================================
// PROJECTS
// ======================================================

const projectNames = [
  'Jira Dashboard',
  'Authentication Platform',
  'Project Management',
  'Customer Portal',
  'Analytics Platform',
]

// ======================================================
// SPRINT NAMES
// ======================================================

const sprintNames: Record<
  string,
  string[]
> = {
  'Jira Dashboard': [
    'Dashboard Foundation',
    'Dashboard Analytics',
    'Dashboard Polish',
  ],

  'Authentication Platform': [
    'Auth Foundation',
    'Security & Verification',
    'Access Control',
  ],

  'Project Management': [
    'Project Setup',
    'Sprint Planning',
    'Workflow Improvements',
  ],

  'Customer Portal': [
    'Portal Foundation',
    'Customer Experience',
    'Portal Improvements',
  ],

  'Analytics Platform': [
    'Analytics Foundation',
    'Dashboard Metrics',
    'Reporting & Insights',
  ],
}

// ======================================================
// COMMENT DATA
// ======================================================

const commentTexts = [
  'Task is progressing well.',
  'Working on this task.',
  'This needs a small update.',
  'Implementation is in progress.',
  'Please review this task.',
  'Changes are ready for review.',
  'I have completed the required changes.',
  'This task has been tested.',
  'Looks good to me.',
  'Everything is working as expected.',
  'Added the required functionality.',
  'I will take care of this.',
  'The issue has been investigated.',
  'Testing is currently in progress.',
  'Ready for final review.',
]

// ======================================================
// CREATE ISSUE CONTENT
// ======================================================

const createIssueContent = (
  issueNumber: number,
  todos: SampleTodo[],
  posts: SamplePost[],
) => {
  const todo = randomItem(todos)
  const post = randomItem(posts)

  const title =
    todo.title.charAt(0).toUpperCase() +
    todo.title.slice(1)

  const description =
    `${post.body} ` +
    `This task is part of the Jira project management seed data. ` +
    `Sample reference #${todo.id}. ` +
    `Seed issue #${issueNumber}.`

  return {
    title,
    description,
  }
}

// ======================================================
// SEED DATABASE
// ======================================================

const seedDatabase = async () => {
  try {
    // ==================================================
    // FETCH SAMPLE DATA
    // ==================================================

    const {
      todos,
      posts,
    } = await fetchSampleData()

    if (
      todos.length === 0 ||
      posts.length === 0
    ) {
      throw new Error(
        'Sample API returned empty data',
      )
    }

    // ==================================================
    // CONNECT
    // ==================================================

    await mongoose.connect(MONGO_URI)

    console.log('')
    console.log(
      'MongoDB connected',
    )

    const db =
      mongoose.connection.db

    if (!db) {
      throw new Error(
        'MongoDB database connection not available',
      )
    }

    const commentCollection =
      db.collection('comments')

    // ==================================================
    // DELETE OLD DATA
    // ==================================================

    console.log('')
    console.log(
      'Deleting old data...',
    )

    await commentCollection.deleteMany({})
    await Issue.deleteMany({})
    await Sprint.deleteMany({})
    await Project.deleteMany({})
    await User.deleteMany({})

    console.log(
      'Old users, projects, sprints, issues and comments deleted',
    )

    // ==================================================
    // CREATE USERS
    // ==================================================

    console.log('')
    console.log(
      'Creating users...',
    )

    const passwordHash =
      await bcrypt.hash(
        'Password123!',
        10,
      )

    const userDocs: any[] = []

    for (
      let i = 1;
      i <= TOTAL_USERS;
      i++
    ) {
      const isAdmin =
        i <= ADMIN_COUNT

      const username =
        isAdmin
          ? `admin${i}`
          : `user${i}`

      const email =
        isAdmin
          ? `admin${i}@jira.com`
          : `user${i}@jira.com`

      userDocs.push({
        Username: username,
        Email: email,
        Password: passwordHash,

        role: isAdmin
          ? 'admin'
          : 'user',

        Avatar:
          getAvatar(username),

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
      })
    }

    const users =
      await User.insertMany(
        userDocs,
      )

    console.log(
      `${users.length} verified users created`,
    )

    // ==================================================
    // ADMIN / NORMAL USERS
    // ==================================================

    const adminUsers =
      users.filter(
        (user) =>
          user.role === 'admin',
      )

    const normalUsers =
      users.filter(
        (user) =>
          user.role === 'user',
      )

    console.log(
      `Admins: ${adminUsers.length}`,
    )

    console.log(
      `Normal users: ${normalUsers.length}`,
    )

    // ==================================================
    // CREATE PROJECTS
    // ==================================================

    console.log('')
    console.log(
      'Creating projects...',
    )

    const projectDocs: any[] = []

    for (
      let i = 0;
      i < TOTAL_PROJECTS;
      i++
    ) {
      const admin =
        randomItem(adminUsers)

      projectDocs.push({
        Tittle:
          projectNames[i],

        subtittle:
          `Project for ${projectNames[i]} development and management.`,

        createdBy:
          admin._id,
      })
    }

    const projects =
      await Project.insertMany(
        projectDocs,
      )

    console.log(
      `${projects.length} projects created`,
    )

    // ==================================================
    // CREATE SPRINTS
    // ==================================================

    console.log('')
    console.log(
      'Creating sprints...',
    )

    const sprintDocs: any[] = []

    let globalSprintNumber = 1

    for (
      const project of projects
    ) {
      const projectName =
        project.Tittle as string

      const availableSprintNames =
        sprintNames[
          projectName
        ] || [
          'Foundation',
          'Development',
          'Improvements',
        ]

      const sprintCount =
        randomNumber(
          MIN_SPRINTS_PER_PROJECT,
          Math.min(
            MAX_SPRINTS_PER_PROJECT,
            availableSprintNames.length,
          ),
        )

      const maxStartOffset = 60

      const projectStart =
        addDays(
          SEED_START_DATE,
          randomNumber(
            0,
            maxStartOffset,
          ),
        )

      for (
        let i = 0;
        i < sprintCount;
        i++
      ) {
        const sprintStart =
          addDays(
            projectStart,
            i * 14,
          )

        let sprintEnd =
          addDays(
            sprintStart,
            13,
          )

        if (
          sprintEnd.getTime() >
          SEED_END_DATE.getTime()
        ) {
          sprintEnd =
            new Date(
              SEED_END_DATE,
            )
        }

        if (
          sprintStart.getTime() >
          SEED_END_DATE.getTime()
        ) {
          continue
        }

        let status: SprintStatus

        if (
          i ===
          sprintCount - 1
        ) {
          status = 'Active'
        } else {
          status = 'Completed'
        }

        sprintDocs.push({
          name:
            availableSprintNames[i],

          startDate:
            startOfDay(
              sprintStart,
            ),

          enddate:
            endOfDay(
              sprintEnd,
            ),

          status,

          createdBy:
            project.createdBy,

          project:
            project._id,

          seedNumber:
            globalSprintNumber,
        })

        globalSprintNumber++
      }
    }

    const sprints =
      await Sprint.insertMany(
        sprintDocs,
      )

    console.log(
      `${sprints.length} sprints created`,
    )

    // ==================================================
    // PROJECT / SPRINT DISTRIBUTION
    // ==================================================

    console.log('')
    console.log(
      '==========================================',
    )

    console.log(
      'PROJECT / SPRINT DISTRIBUTION',
    )

    console.log(
      '==========================================',
    )

    for (
      const project of projects
    ) {
      const projectSprints =
        sprints.filter(
          (sprint) =>
            String(
              sprint.project,
            ) ===
            String(
              project._id,
            ),
        )

      console.log(
        `${project.Tittle}: ${projectSprints.length} sprints`,
      )

      projectSprints.forEach(
        (sprint) => {
          console.log(
            `   - ${sprint.name}`,
          )
        },
      )
    }

    // ==================================================
    // CREATE EXACTLY 1000 ISSUES
    // ==================================================

    console.log('')
    console.log(
      '==========================================',
    )

    console.log(
      `CREATING EXACTLY ${TOTAL_ISSUES} ISSUES`,
    )

    console.log(
      '==========================================',
    )

    const issueDocs: any[] = []

    let issueNumber = 1

    // ==================================================
    // GUARANTEED USER ASSIGNMENT
    // ==================================================

    let normalUserIndex = 0

    // ==================================================
    // EXACT ISSUE DISTRIBUTION
    // ==================================================

    const sprintCount =
      sprints.length

    const baseIssuesPerSprint =
      Math.floor(
        TOTAL_ISSUES /
          sprintCount,
      )

    const remainingIssues =
      TOTAL_ISSUES %
      sprintCount

    let generatedIssueCount = 0

    console.log(
      `Total sprints: ${sprintCount}`,
    )

    console.log(
      `Base issues per sprint: ${baseIssuesPerSprint}`,
    )

    console.log(
      `Extra issues: ${remainingIssues}`,
    )

    // ==================================================
    // LOOP THROUGH SPRINTS
    // ==================================================

    for (
      let sprintIndex = 0;
      sprintIndex <
      sprints.length;
      sprintIndex++
    ) {
      const sprint =
        sprints[sprintIndex]

      const issueCount =
        baseIssuesPerSprint +
        (
          sprintIndex <
          remainingIssues
            ? 1
            : 0
        )

      const sprintStart =
        startOfDay(
          new Date(
            sprint.startDate,
          ),
        )

      const sprintEnd =
        endOfDay(
          new Date(
            sprint.enddate,
          ),
        )

      for (
        let i = 0;
        i < issueCount;
        i++
      ) {
        // STATUS

        const status =
          randomItem(
            issueStatuses,
          )

        // START DATE

        const startDate =
          randomDate(
            sprintStart,
            sprintEnd,
          )

        // END DATE

        let endDate:
          | Date
          | null = null

        if (
          status === 'Done'
        ) {
          endDate =
            randomDate(
              startDate,
              sprintEnd,
            )
        }

        // ASSIGNEE

        let assignee

        /*
         * First 195 issues:
         *
         * user1  -> issue 1
         * user2  -> issue 2
         * ...
         * user195 -> issue 195
         *
         * Remaining issues are random.
         */

        if (
          normalUserIndex <
          normalUsers.length
        ) {
          assignee =
            normalUsers[
              normalUserIndex
            ]

          normalUserIndex++
        } else {
          assignee =
            randomItem(
              normalUsers,
            )
        }

        // CREATED BY

        const createdBy =
          randomItem(
            adminUsers,
          )

        // ISSUE TYPE

        const issueType =
          randomItem(
            issueTypes,
          )

        // EPIC

        const epic =
          randomItem(
            epics,
          )

        // SAMPLE API CONTENT

        const sampleContent =
          createIssueContent(
            issueNumber,
            todos,
            posts,
          )

        // CREATE ISSUE

        issueDocs.push({
          key:
            `BOARD-${String(
              issueNumber,
            ).padStart(5, '0')}`,

          title:
            sampleContent.title,

          description:
            sampleContent.description,

          status,

          type:
            issueType,

          storyPoints:
            randomItem(
              storyPoints,
            ),

          priority:
            randomItem(
              priorities,
            ),

          assignee:
            assignee._id,

          epic,

          createdBy:
            createdBy._id,

          sprint:
            sprint._id,

          startDate,

          endDate,
        })

        issueNumber++
        generatedIssueCount++
      }
    }

    // ==================================================
    // EXACT ISSUE COUNT VALIDATION
    // ==================================================

    console.log('')

    console.log(
      `Generated issues: ${generatedIssueCount}`,
    )

    if (
      generatedIssueCount !==
      TOTAL_ISSUES
    ) {
      throw new Error(
        `Issue generation failed. Expected ${TOTAL_ISSUES}, generated ${generatedIssueCount}`,
      )
    }

    // ==================================================
    // INSERT ISSUES
    // ==================================================

    console.log('')

    console.log(
      `Inserting exactly ${TOTAL_ISSUES} issues...`,
    )

    const issues =
      await Issue.insertMany(
        issueDocs,
      )

    console.log(
      `${issues.length} issues created`,
    )

    // ==================================================
    // INSERT COUNT VALIDATION
    // ==================================================

    if (
      issues.length !==
      TOTAL_ISSUES
    ) {
      throw new Error(
        `Issue count validation failed. Expected ${TOTAL_ISSUES}, got ${issues.length}`,
      )
    }

    // ==================================================
    // SPRINT / ISSUE DISTRIBUTION
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'SPRINT / ISSUE DISTRIBUTION',
    )

    console.log(
      '==========================================',
    )

    for (
      const sprint of sprints
    ) {
      const count =
        issues.filter(
          (issue) =>
            String(
              issue.sprint,
            ) ===
            String(
              sprint._id,
            ),
        ).length

      console.log(
        `${sprint.name}: ${count} issues`,
      )
    }

    // ==================================================
    // USER / ISSUE DISTRIBUTION
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'USER / ISSUE DISTRIBUTION',
    )

    console.log(
      '==========================================',
    )

    const usersWithoutIssues: string[] =
      []

    let totalAssignedIssues = 0

    for (
      const user of normalUsers
    ) {
      const assignedIssues =
        issues.filter(
          (issue) =>
            String(
              issue.assignee,
            ) ===
            String(
              user._id,
            ),
        )

      totalAssignedIssues +=
        assignedIssues.length

      console.log(
        `${user.Username}: ${assignedIssues.length} issues`,
      )

      if (
        assignedIssues.length ===
        0
      ) {
        usersWithoutIssues.push(
          user.Username,
        )
      }
    }

    console.log('')

    console.log(
      `Total assigned issues: ${totalAssignedIssues}`,
    )

    console.log(
      `Users without issues: ${usersWithoutIssues.length}`,
    )

    if (
      usersWithoutIssues.length >
      0
    ) {
      console.log(
        'Users without issues:',
      )

      usersWithoutIssues.forEach(
        (username) => {
          console.log(
            ` - ${username}`,
          )
        },
      )
    } else {
      console.log(
        '✓ Every normal user has at least one assigned issue',
      )
    }

    // ==================================================
    // CREATE COMMENTS
    // ==================================================

    console.log('')

    console.log(
      'Creating comments...',
    )

    const commentDocs: any[] =
      []

    for (
      const issue of issues
    ) {
      const commentCount =
        randomNumber(
          MIN_COMMENTS_PER_ISSUE,
          MAX_COMMENTS_PER_ISSUE,
        )

      const issueStart =
        issue.startDate
          ? new Date(
              issue.startDate,
            )
          : SEED_START_DATE

      let commentEnd =
        new Date(
          SEED_END_DATE,
        )

      if (
        issueStart.getTime() >
        commentEnd.getTime()
      ) {
        commentEnd =
          new Date(
            issueStart,
          )
      }

      for (
        let i = 0;
        i < commentCount;
        i++
      ) {
        const user =
          randomItem(users)

        const createdAt =
          randomDate(
            issueStart,
            commentEnd,
          )

        commentDocs.push({
          comment:
            randomItem(
              commentTexts,
            ),

          createdBy:
            user._id,

          issue:
            issue._id,

          createdAt,

          updatedAt:
            createdAt,
        })
      }
    }

    // ==================================================
    // VALIDATE COMMENTS
    // ==================================================

    console.log(
      'Validating comments...',
    )

    const invalidComments =
      commentDocs.filter(
        (item) =>
          !item.comment ||
          !item.createdBy ||
          !item.issue,
      )

    if (
      invalidComments.length >
      0
    ) {
      throw new Error(
        `${invalidComments.length} invalid comments found`,
      )
    }

    // ==================================================
    // INSERT COMMENTS
    // ==================================================

    await commentCollection.insertMany(
      commentDocs,
    )

    console.log(
      `${commentDocs.length} comments created`,
    )

    // ==================================================
    // DATABASE COUNTS
    // ==================================================

    const userCount =
      await User.countDocuments()

    const projectCount =
      await Project.countDocuments()

    const sprintCountDatabase =
      await Sprint.countDocuments()

    const issueCount =
      await Issue.countDocuments()

    const commentCount =
      await commentCollection.countDocuments()

    // ==================================================
    // USER VALIDATION
    // ==================================================

    const unverifiedUsers =
      await User.countDocuments({
        isVerified: {
          $ne: true,
        },
      })

    const adminCount =
      await User.countDocuments({
        role: 'admin',
      })

    const normalUserCount =
      await User.countDocuments({
        role: 'user',
      })

    // ==================================================
    // AVATAR VALIDATION
    // ==================================================

    const usersWithoutAvatar =
      await User.countDocuments({
        $or: [
          {
            Avatar: {
              $exists: false,
            },
          },
          {
            Avatar: '',
          },
          {
            Avatar: null,
          },
        ],
      })

    // ==================================================
    // ISSUE DATE VALIDATION
    // ==================================================

    const allIssues =
      await Issue.find()

    let invalidDateIssues = 0
    let doneIssues = 0
    let unfinishedIssues = 0
    let issuesOutsideSixMonths = 0

    for (
      const issue of allIssues
    ) {
      if (
        !issue.startDate
      ) {
        invalidDateIssues++
        continue
      }

      const issueStart =
        issue.startDate.getTime()

      // START DATE RANGE

      if (
        issueStart <
          SEED_START_DATE.getTime() ||
        issueStart >
          SEED_END_DATE.getTime()
      ) {
        issuesOutsideSixMonths++
      }

      // DONE

      if (
        issue.status ===
        'Done'
      ) {
        doneIssues++

        if (
          !issue.endDate
        ) {
          invalidDateIssues++
          continue
        }

        if (
          issue.endDate.getTime() <
          issue.startDate.getTime()
        ) {
          invalidDateIssues++
        }

        if (
          issue.endDate.getTime() >
          SEED_END_DATE.getTime()
        ) {
          invalidDateIssues++
        }
      }

      // NOT DONE

      else {
        unfinishedIssues++

        if (
          issue.endDate
        ) {
          invalidDateIssues++
        }
      }
    }

    // ==================================================
    // PROJECT / SPRINT VALIDATION
    // ==================================================

    const sprintsWithoutProject =
      await Sprint.countDocuments({
        $or: [
          {
            project: {
              $exists: false,
            },
          },
          {
            project: null,
          },
        ],
      })

    const issuesWithoutSprint =
      await Issue.countDocuments({
        $or: [
          {
            sprint: {
              $exists: false,
            },
          },
          {
            sprint: null,
          },
        ],
      })

    // ==================================================
    // ISSUE ASSIGNEE VALIDATION
    // ==================================================

    const issuesWithoutAssignee =
      await Issue.countDocuments({
        $or: [
          {
            assignee: {
              $exists: false,
            },
          },
          {
            assignee: null,
          },
        ],
      })

    // ==================================================
    // COMMENT VALIDATION
    // ==================================================

    const commentsWithoutIssue =
      await commentCollection.countDocuments(
        {
          issue: {
            $exists: false,
          },
        },
      )

    const commentsWithoutText =
      await commentCollection.countDocuments(
        {
          comment: {
            $exists: false,
          },
        },
      )

    const commentsWithoutCreator =
      await commentCollection.countDocuments(
        {
          createdBy: {
            $exists: false,
          },
        },
      )

    // ==================================================
    // PRINT COUNTS
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'DATABASE COUNTS',
    )

    console.log(
      '==========================================',
    )

    console.log(
      `Users: ${userCount}`,
    )

    console.log(
      `Admins: ${adminCount}`,
    )

    console.log(
      `Normal users: ${normalUserCount}`,
    )

    console.log(
      `Users without avatar: ${usersWithoutAvatar}`,
    )

    console.log(
      `Projects: ${projectCount}`,
    )

    console.log(
      `Sprints: ${sprintCountDatabase}`,
    )

    console.log(
      `Issues: ${issueCount}`,
    )

    console.log(
      `Comments: ${commentCount}`,
    )

    console.log(
      `Unverified users: ${unverifiedUsers}`,
    )

    console.log(
      `Issues without assignee: ${issuesWithoutAssignee}`,
    )

    // ==================================================
    // ISSUE DATE RESULTS
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'ISSUE DATE VALIDATION',
    )

    console.log(
      '==========================================',
    )

    console.log(
      `Done issues: ${doneIssues}`,
    )

    console.log(
      `Unfinished issues: ${unfinishedIssues}`,
    )

    console.log(
      `Invalid issue date records: ${invalidDateIssues}`,
    )

    console.log(
      `Issues outside 6-month range: ${issuesOutsideSixMonths}`,
    )

    // ==================================================
    // RELATIONSHIP VALIDATION
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'RELATIONSHIP VALIDATION',
    )

    console.log(
      '==========================================',
    )

    console.log(
      `Sprints without project: ${sprintsWithoutProject}`,
    )

    console.log(
      `Issues without sprint: ${issuesWithoutSprint}`,
    )

    console.log(
      `Issues without assignee: ${issuesWithoutAssignee}`,
    )

    // ==================================================
    // USER ASSIGNMENT VALIDATION
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'USER ASSIGNMENT VALIDATION',
    )

    console.log(
      '==========================================',
    )

    console.log(
      `Normal users: ${normalUsers.length}`,
    )

    console.log(
      `Users without assigned issues: ${usersWithoutIssues.length}`,
    )

    if (
      usersWithoutIssues.length >
      0
    ) {
      console.log(
        'Users without issues:',
      )

      usersWithoutIssues.forEach(
        (username) => {
          console.log(
            ` - ${username}`,
          )
        },
      )
    } else {
      console.log(
        '✓ Every normal user has at least one assigned issue',
      )
    }

    // ==================================================
    // COMMENT RESULTS
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'COMMENT VALIDATION',
    )

    console.log(
      '==========================================',
    )

    console.log(
      `Comments without issue: ${commentsWithoutIssue}`,
    )

    console.log(
      `Comments without text: ${commentsWithoutText}`,
    )

    console.log(
      `Comments without creator: ${commentsWithoutCreator}`,
    )

    // ==================================================
    // FINAL VALIDATION
    // ==================================================

    if (
      userCount !==
      TOTAL_USERS
    ) {
      throw new Error(
        'User count validation failed',
      )
    }

    if (
      adminCount !==
      ADMIN_COUNT
    ) {
      throw new Error(
        'Admin count validation failed',
      )
    }

    if (
      normalUserCount !==
      TOTAL_USERS -
        ADMIN_COUNT
    ) {
      throw new Error(
        'Normal user count validation failed',
      )
    }

    if (
      usersWithoutAvatar !==
      0
    ) {
      throw new Error(
        'Some users do not have avatars',
      )
    }

    if (
      projectCount !==
      TOTAL_PROJECTS
    ) {
      throw new Error(
        'Project count validation failed',
      )
    }

    if (
      sprintCountDatabase <
      TOTAL_PROJECTS *
        MIN_SPRINTS_PER_PROJECT
    ) {
      throw new Error(
        'Sprint count validation failed',
      )
    }

    if (
      issueCount !==
      TOTAL_ISSUES
    ) {
      throw new Error(
        `Issue count validation failed. Expected ${TOTAL_ISSUES}, got ${issueCount}`,
      )
    }

    if (
      unverifiedUsers !==
      0
    ) {
      throw new Error(
        'Some users are not verified',
      )
    }

    if (
      invalidDateIssues !==
      0
    ) {
      throw new Error(
        'Issue date validation failed',
      )
    }

    if (
      issuesOutsideSixMonths !==
      0
    ) {
      throw new Error(
        'Some issues are outside the 6-month date range',
      )
    }

    if (
      sprintsWithoutProject !==
      0
    ) {
      throw new Error(
        'Some sprints do not belong to a project',
      )
    }

    if (
      issuesWithoutSprint !==
      0
    ) {
      throw new Error(
        'Some issues do not belong to sprints',
      )
    }

    if (
      issuesWithoutAssignee !==
      0
    ) {
      throw new Error(
        'Some issues do not have an assignee',
      )
    }

    if (
      usersWithoutIssues.length !==
      0
    ) {
      throw new Error(
        'Some normal users do not have assigned issues',
      )
    }

    if (
      commentsWithoutIssue !==
        0 ||
      commentsWithoutText !==
        0 ||
      commentsWithoutCreator !==
        0
    ) {
      throw new Error(
        'Comment validation failed',
      )
    }

    // ==================================================
    // SUCCESS
    // ==================================================

    console.log('')

    console.log(
      '==========================================',
    )

    console.log(
      'SEED COMPLETED SUCCESSFULLY',
    )

    console.log(
      '==========================================',
    )

    console.log('')

    console.log(
      'Seed summary:',
    )

    console.log(
      `✓ ${TOTAL_USERS} verified users`,
    )

    console.log(
      `✓ ${ADMIN_COUNT} admins`,
    )

    console.log(
      `✓ ${
        TOTAL_USERS -
        ADMIN_COUNT
      } normal users`,
    )

    console.log(
      `✓ ${projectCount} projects`,
    )

    console.log(
      `✓ ${sprintCountDatabase} sprints`,
    )

    console.log(
      `✓ ${TOTAL_ISSUES} issues`,
    )

    console.log(
      `✓ ${commentCount} comments`,
    )

    console.log(
      '✓ All users have avatars',
    )

    console.log(
      '✓ All normal users have at least one issue',
    )

    console.log(
      '✓ All sprints belong to projects',
    )

    console.log(
      '✓ All issues belong to sprints',
    )

    console.log(
      '✓ All issues have assignees',
    )

    console.log(
      '✓ Issue titles/descriptions use sample API data',
    )

    console.log(
      '✓ Issue dates are valid',
    )

    console.log(
      '✓ All users are verified',
    )

    console.log(
      '✓ Data is inside the 6-month range',
    )

    console.log('')

    console.log(
      'Login credentials:',
    )

    console.log(
      'Admin: admin1@jira.com',
    )

    console.log(
      'Normal user: user1@jira.com',
    )

    console.log(
      'Password: Password123!',
    )
  } catch (error) {
    console.error(
      'SEED ERROR:',
      error,
    )
  } finally {
    await mongoose.disconnect()

    console.log(
      'MongoDB disconnected',
    )
  }
}

// ======================================================
// RUN
// ======================================================

seedDatabase()