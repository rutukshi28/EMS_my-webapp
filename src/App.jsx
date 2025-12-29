import React, { use, useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdmineDashboard from './components/Dashboard/AdmineDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const[user, setUser] = useState(null)
  const[loggedInUserData, setLoggedInUserData] = useState(null)
  const authData = useContext(AuthContext)
  
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)

      setUser(userData.role)
      if (userData.role === 'employee') setLoggedInUserData(userData.data)
      if (userData.role === 'admin') setLoggedInUserData(userData.data || null)
    }
  },[])

  const handleLogin = (email, password) => {
    // Check admin credentials from stored admin list
    if (authData && authData.admin) {
      const adminUser = authData.admin.find((a) => a.email === email && a.password === password)
      if (adminUser) {
        setUser('admin')
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: adminUser }))
        return
      }
    }

    // Check employee credentials
    if (authData && authData.employees) {
      const employee = authData.employees.find((e) => e.email === email && e.password === password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        return
      }
    }

    alert('Invalid Credentials')
  }

  

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === 'admin' && <AdmineDashboard changeUser={setUser} />}

      {user === 'employee' && <EmployeeDashboard data={loggedInUserData} changeUser={setUser} />}
    </>
  )
}

export default App
