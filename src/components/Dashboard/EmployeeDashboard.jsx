import React, { useContext } from 'react'
import Header from '../others/Header'
import TaskListNum from '../others/TaskListNum'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {
  const authData = useContext(AuthContext)

  // Prefer fresh employee data from AuthContext (so updates reflect without reload)
  const currentEmployee = authData?.employees?.find(e => e.id === props.data?.id) ?? props.data

  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
      
      <Header changeUser={props.changeUser} data={currentEmployee} />
      <TaskListNum data={currentEmployee} />
      <TaskList data={currentEmployee} />
    </div>
  )
}

export default EmployeeDashboard
