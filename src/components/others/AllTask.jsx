import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

  const authData = useContext(AuthContext)
  console.log(authData.employees);
  

  return (

    <div className='bg-[#1c1c1c] p-5 rounded-xl mt-5 '>

      <div className='bg-red-300 py-2 mb-2 rounded px-4 flex justify-between'>
        <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
        <h3 className='text-lg font-medium w-1/5'>Task</h3>
        <h5 className='text-lg font-medium w-1/5'>Active status </h5>
        <h5 className='text-lg font-medium w-1/5'>Completed</h5>
        <h5 className='text-lg font-medium w-1/5'>Failed</h5>
      </div>

      <div className='overflow-auto'>
        {authData.employees.map(function(elem, idx) {

        return <div key={idx} className='border-2 border-emerald-500 py-2 mb-2 rounded px-4 flex justify-between'>
        <h2 className='text-lg font-medium w-1/5'>{elem.username}</h2>
        <h3 className='text-lg font-medium w-1/5'>{elem.taskCounts.newTask}</h3>
        <h5 className='text-lg font-medium w-1/5'>{elem.taskCounts.active} </h5>
        <h5 className='text-lg font-medium w-1/5'>{elem.taskCounts.completed}</h5>
        <h5 className='text-lg font-medium w-1/5'>{elem.taskCounts.failed}</h5>
      </div>
      })}
      </div>
      
    </div>
  )
}

export default AllTask
