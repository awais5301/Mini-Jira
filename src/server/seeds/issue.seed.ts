import mongoose from "mongoose";
import Issue from "../modules/issues/issue.model.js";

const issues = [
  {
    key: 'AUTH-001',
  title: 'Set up JWT refresh token rotation on login flow',
  description: 'Implement refresh token rotation for authentication.',
    status: 'To Do',
    type: 'Task',
    storyPoints: 5,
    priority: 'Medium',
    assignee: 'FM',
    epic: 'Authentication',
  },
  {
      key: 'BOARD-001',
  title: 'Card drag-and-drop breaks when a column is empty',
  description: 'Fix drag and drop behavior for empty columns.',
    status: 'To Do',
    type: 'Bug',
    storyPoints: 3,
    priority: 'High',
    assignee: 'RH',
    epic: 'Board',
  },
  {
    key: 'BOARD-002',
    title: 'Design empty state for boards with no cards',
    description: 'Create an empty state for boards without issues.',
    status: 'In Progress',
    type: 'Story',
    storyPoints: 2,
    priority: 'Low',
    assignee: 'SA',
    epic: 'Board',
  },
]


const seedIssues = async () => {
    try{ 
            await mongoose.connect('mongodb://localhost:27017/Jira-app')

            for (const issue of issues) {
    const exists = await Issue.findOne({ key: issue.key })

    if (!exists) {
      await Issue.create(issue)
    }
  }


            console.log('seeded issues')

            await mongoose.connection.close();

    }catch(error){
        
        console.log(error)
    }
}


seedIssues();