import 'dotenv/config'
import express  from "express";
import cors from 'cors'
import './db/db_config.js'
import authRoutes from './modules/auth/auth.route.js'
import issueRoutes from './modules/issues/issue.route.js'
import userRutes from './modules/users/user.route.js'
import commentRoutes from './modules/comments/comments.route.js'
import projectRoutes from './modules/projects/project.routes.js'
import adminRoutes from './modules/admin/admin.route.js'
import SprintRouter from './modules/sprints/sprint.route.js'
import otpRoutes from './modules/auth/otp.routes.js';
const app = express();
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url)
  console.log("BODY:", req.body)
  next()
})

console.log("EMAIL USER:", process.env.EMAIL_USERNAME);
console.log("EMAIL PASS EXISTS:", !!process.env.EMAIL_PASSWORD);
console.log("EMAIL PASS LENGTH:", process.env.EMAIL_PASSWORD?.length);
app.use('/api/auth' , authRoutes)
app.use('/api/issues', issueRoutes)

app.use('/api/users', userRutes)
app.use('/api', adminRoutes)
app.use('/api' , commentRoutes)

app.use("/api", otpRoutes);
app.use("/api", projectRoutes)

app.use('/api/sprint', SprintRouter)

app.listen(3000, () => {
    console.log("server running")
});