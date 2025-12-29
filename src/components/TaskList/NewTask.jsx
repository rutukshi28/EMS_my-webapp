import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { acceptTaskById } from '../../utils/LocalStorage'

const NewTask = ({data}) => {
  const authData = useContext(AuthContext)

  const acceptTask = () => {
    // use helper to update storage and recompute counts
    try {
      acceptTaskById(data.id)
      if (typeof authData.refresh === 'function') authData.refresh()
    } catch (e) {
      console.error('acceptTask error', e)
    }
  }

  return (
    <div className='h-full shrink-0 w-75 p-5 bg-yellow-300 rounded-xl'>
          <div className='flex items-center justify-between'>
            <h3 className='bg-blue-600 text-sm px-3 py-1 rounded-xl '>{data.category}</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
          <p className='text-sm mt-2'>{data.description} </p>

          <div className='mt-4'>
            <button onClick={acceptTask} className='bg-pink-400 px-2 py-1 text-sm'>Accept Task</button>
          </div>
    </div>
  )
}

export default NewTask
