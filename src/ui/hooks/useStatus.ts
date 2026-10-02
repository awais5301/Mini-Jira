import { useState } from 'react'
import type { IssueStatus } from '../types/common'

const useStatus = (val: IssueStatus | null = null) => {
  const [status, setStatus] = useState<IssueStatus | null>(val)

  const changeState = (id: IssueStatus) => {
    setStatus(id)
    console.log(status)
  }

  return {
    status,
    changeState,
  }
}

export default useStatus