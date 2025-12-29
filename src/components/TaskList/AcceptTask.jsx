import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { setTaskStatus } from '../../utils/LocalStorage'

const AcceptTask = ({data}) => {
  const authData = useContext(AuthContext)

  const updateTaskStatus = (status) => {
    try {
      setTaskStatus(data.id, status)
      if (typeof authData.refresh === 'function') authData.refresh()
    } catch (e) {
      console.error('updateTaskStatus error', e)
    }
  }

  return (
     <div className='h-full shrink-0 w-75 p-5 bg-fuchsia-600 rounded-xl'>
          <div className='flex items-center justify-between'>
            <h3 className='text-sm px-3 py-1 rounded-xl bg-blue-500 '>{data.category}</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
          <p className='text-sm mt-2'>{data.description}</p>

          <div className='flex justify-between mt-4'>
            <button onClick={() => updateTaskStatus('completed')} className='bg-green-500 px-2 py-1 text-sm '>Mark as Completed</button>
            <button onClick={() => updateTaskStatus('failed')} className='bg-red-500 px-2 py-1 text-sm '>Mark as Failed</button>
          </div>
      </div>
  )
}

export default AcceptTask
