import React from 'react'

const TaskListNum = ({data}) => {
  const computeCounts = (tasks = []) => {
    return tasks.reduce((acc, t) => {
      if (t.active) acc.active += 1
      if (t.newTask) acc.newTask += 1
      if (t.completed) acc.completed += 1
      if (t.failed) acc.failed += 1
      return acc
    }, { active: 0, newTask: 0, completed: 0, failed: 0 })
  }

  const counts = data?.taskCounts ?? computeCounts(data?.tasks ?? [])

  return (
    <div className='flex mt-10 gap-5 justify-between screen'>
      <div className='rounded-xl w-[40%] py-8 px-10 bg-pink-600 '>
        <h2 className='text-3xl font-semibold'>{counts.newTask}</h2>
        <h3 className='text-xl font-medium'>New task</h3>
      </div>
      <div className='rounded-xl w-[40%] py-8 px-10 bg-amber-600 '>
        <h2 className='text-3xl font-semibold'>{counts.completed}</h2>
        <h3 className='text-xl font-medium'>complated task</h3>
      </div>
      <div className='rounded-xl py-8 px-10 bg-green-600 w-[40%]'>
        <h2 className='text-3xl font-semibold'>{counts.active}</h2>
        <h3 className='text-xl font-medium'>Accepted task</h3>
      </div>
      <div className='rounded-xl py-8 px-10 bg-blue-600 w-[40%]'>
        <h2 className='text-3xl font-semibold'>{counts.failed}</h2>
        <h3 className='text-xl font-medium'>Failed task</h3>
      </div>
    </div>
  )
}

export default TaskListNum
