import mongoose from 'mongoose';


const db = mongoose.connect("mongodb://localhost:27017/Jira-app")
.then(()=>{
    console.log("DB COnnected")
})

  .catch((error) => {
    console.log('Unable to connect DB', error)
  })

export default db