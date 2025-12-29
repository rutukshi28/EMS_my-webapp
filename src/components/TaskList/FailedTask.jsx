import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { setTaskStatus } from '../../utils/LocalStorage'

const FailedTask = ({data}) => {
  const authData = useContext(AuthContext)
  const markFailed = () => {
    try {
      setTaskStatus(data.id, 'failed')
      if (typeof authData.refresh === 'function') authData.refresh()
    } catch (e) {
      console.error('markFailed error', e)
    }
  }

  return (
    <div className='h-full flex-shrink-  w-[300] p-5 bg-orange-300 rounded-xl'>
          <div className='flex items-center justify-between'>
            <h3 className='bg-blue-600 text-sm px-3 py-1 rounded-xl '>{data.category}</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
          <p className='text-sm mt-2'>{data.description}</p>

          <div className='mt-4'>
            <button onClick={markFailed} className='bg-red-400 px-2 py-1 text-sm w-full'>Mark as Failed</button>
          </div>
    </div>
  )
}

export default FailedTask
