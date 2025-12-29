import React, { useState, useContext } from 'react'
import Header from './Header'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = (props) => {
  const authData = useContext(AuthContext)

  const [title, setTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    // Basic validation
    if (!title || !taskDate || !assignTo) {
      alert('Please provide Title, Date, and select an Assignee.')
      return
    }

    const newTask = { id: Date.now(), title, description: taskDescription, date: taskDate, assignTo, category, active: false, newTask: true, completed: false, failed: false }

    const employees = authData?.employees ?? []
    if (!employees.length) {
      alert('Employee list not loaded yet. Please try again shortly.')
      return
    }

    const assigneeIndex = employees.findIndex(
      (emp) => String(emp.id) === String(assignTo)
    )

    if (assigneeIndex === -1) {
      alert('No employee selected')
      return
    }

    // Append task and recompute counts from tasks (avoid drift)
    const updatedEmployees = employees.map((emp, idx) => {
      if (idx !== assigneeIndex) return emp
      const updatedTasks = [...(emp.tasks || []), newTask]
      const updatedCounts = updatedTasks.reduce(
        (acc, t) => {
          acc.active += t.active ? 1 : 0
          acc.newTask += t.newTask ? 1 : 0
          acc.completed += t.completed ? 1 : 0
          acc.failed += t.failed ? 1 : 0
          return acc
        },
        { active: 0, newTask: 0, completed: 0, failed: 0 }
      )
      return { ...emp, tasks: updatedTasks, taskCounts: updatedCounts }
    })

    // Persist to localStorage and refresh context so UI updates via React
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
    if (typeof authData.refresh === 'function') authData.refresh()

    console.log('Task created for:', updatedEmployees[assigneeIndex].username)
    alert(`Task created for: ${updatedEmployees[assigneeIndex].username}`)

    // reset form fields 
    setTitle('')
    setTaskDate('')
    setTaskDescription('')
    setAssignTo('')
    setCategory('')
  }

  return (
    <div className="w-full p-7">

      <Header changeUser={props.changeUser} />
    
          <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
            <form onSubmit={(e)=>{
              submitHandler(e)
            }}
             className="flex flex-wrap w-full  items-start justify-between ">
              <div className="w-1/2 pr-5">
              <div>
                <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
                <input
                 value={title}
                 onChange={(e) => {
                  setTitle(e.target.value)
                 }}
                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="Task title" />
              </div>
              <div>
                <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
                <input
                 value={taskDate}
                 onChange={(e) => {
                  setTaskDate(e.target.value)
                 }}
                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="date" />
              </div>
              <div>
                <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
                <select
                 value={assignTo}
                 onChange={(e) => {
                  setAssignTo(e.target.value)
                 }}
                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-[#111827] text-white border-[1px] border-gray-700 mb-4 appearance-none">
                  <option value="" disabled className="text-gray-400">Select employee</option>
                  {authData?.employees?.map(emp => (
                    <option key={emp.id} value={String(emp.id)} className="bg-[#111827] text-white">{emp.username} ({emp.email})</option>
                  ))}
                </select>
              </div>
              <div>
                <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
                <input
                 value={category}
                 onChange={(e) => {
                  setCategory(e.target.value)
                 }}
                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="design, dev etc" />
              </div>
              
            </div>
    
              <div className="w-1/2">
                <h3 className="text-sm text-gray-300 mb-0.5" >Description</h3>
                <textarea
                 value={taskDescription}
                 onChange={(e) => {
                  setTaskDescription(e.target.value)
                 }}
                className="w-full h-38 text-sm py-2 px-4 outline-none bg-transparent rounded mt-3 border-[1px] border-gray-400 mb-4 " name="" id="" cols={30} rows={10}></textarea>

                <button type="submit" disabled={!authData?.employees?.length || !title || !taskDate || !assignTo} className={`bg-emerald-500 w-full mt-3 text-sm px-5 rounded hover:bg-emerald-600 py-3 ${(!authData?.employees?.length || !title || !taskDate || !assignTo) ? 'opacity-50 cursor-not-allowed' : ''}`}>Create Task</button>
              </div>
            </form>
          </div>
        </div>
  )
}

export default CreateTask
