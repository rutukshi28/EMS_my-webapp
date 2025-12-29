import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/LocalStorage'



export const AuthContext = createContext()

const AuthProvider = ({children}) => {

  // Provide a safe default so consumers can access arrays without null checks
  const [userData, setUserData] = useState({ employees: [], admin: [] })

  const refresh = () => {
    const {employees, admin} = getLocalStorage()
    setUserData({employees, admin})
  }

  useEffect(() => {
    refresh()
  }, [])

  return (
    <AuthContext.Provider value={{ ...userData, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
