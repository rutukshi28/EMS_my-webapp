import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { setTaskStatus } from '../../utils/LocalStorage'

const CompleteTask = ({data}) => {
  const authData = useContext(AuthContext)

  // Prefer the persisted task object from context (localStorage backend)
  const findTask = () => {
    const employees = authData?.employees ?? []
    for (const emp of employees) {
      const t = (emp.tasks || []).find(
        (t) => t.id === data.id || (!t.id && t.title === data.title && t.date === data.date && t.description === data.description)
      )
      if (t) return t
    }
    return data
  }

  const task = findTask()

  const markAsFailed = () => {
    try {
      setTaskStatus(task.id, 'failed')
      if (typeof authData.refresh === 'function') authData.refresh()
    } catch (e) {
      console.error('markAsFailed error', e)
    }
  }

  return (
    <div className='h-full shrink-0 w-75 p-5 bg-green-300 rounded-xl'>
          <div className='flex items-center justify-between'>
            <h3 className='bg-blue-600 text-sm px-3 py-1 rounded-xl '>{task.category}</h3>
            <h4 className='text-sm'>{task.date}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{task.title}</h2>
          <p className='text-sm mt-2'> {task.description}</p>

          <div className='mt-2 flex gap-2'>
            <button className='bg-purple-400 px-2 py-1 w-full' disabled>Completed</button>
            {!task?.completed && (
              <button onClick={markAsFailed} className='bg-red-500 px-2 py-1 text-white'>Mark as Failed</button>
            )}
          </div>
    </div>
  )
}

export default CompleteTask
