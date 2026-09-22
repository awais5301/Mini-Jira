import express  from "express";
import cors from 'cors'
import './db/db_config.js'
import authRoutes from './routes/auth.route.js'
import issueRoutes from './routes/issue.route.js'
import userRutes from './routes/user.route.js'
import commentRoutes from './routes/comments.route.js'
import 'dotenv/config'
import adminRoutes from './routes/admin.route.js'
import SprintRouter from './routes/sprint.route.js'
const app = express();
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url)
  console.log("BODY:", req.body)
  next()
})
app.use('/api/auth' , authRoutes)
app.use('/api/issues', issueRoutes)

app.use('/api/users', userRutes)
app.use('/api', adminRoutes)
app.use('/api' , commentRoutes)


app.use('/api/sprint', SprintRouter)

app.listen(3000, () => {
    console.log("server running")
});