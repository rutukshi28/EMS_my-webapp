import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
    <div id='taskList' className='h-[55%] overflow-x-auto flex flex-nowrap items-center justify-start gap-5 w-full py-2 mt-10'>
      {data.tasks.map((elem, idx) => {

         if(elem.active) {
          return <AcceptTask data={elem} key={idx}/>
         }
         if(elem.newTask) {
          return <NewTask data={elem} key={idx} />
         }
         if(elem.completed){
          return <CompleteTask data={elem} key={idx} />
         }
         if(elem.failed) {
          return <FailedTask data={elem} key={idx} />
         }

      })}
      
    </div>
  )
}

export default TaskList
