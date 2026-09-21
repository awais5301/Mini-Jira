import { useEffect, useState } from "react"

import { getUsers } from "../api/admin.api"

import type { usertype } from "../types/user"

const useUsers = () => {
  const [users, setUsers] = useState<usertype[]>([])

  const fetchUsers = async () => {
    const allusers = await getUsers()

    console.log(allusers)

    setUsers(allusers.user)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return {
    users,
    fetchUsers,
  }
}

export default useUsers