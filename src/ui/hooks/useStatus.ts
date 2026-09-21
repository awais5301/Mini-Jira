import { useState } from 'react'

type Status = 'To Do' | 'In Progress' | 'In Review' | 'Done'

const useStatus = (val: Status | null = null) => {
  const [status, setStatus] = useState<Status | null>(val)

  const changeState = (id: Status) => {
    setStatus(id)
    console.log(status)
  }

  return {
    status,
    changeState,
  }
}

export default useStatus