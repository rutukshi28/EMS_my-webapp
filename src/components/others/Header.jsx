import React from 'react'

const Header = ({data, changeUser}) => {
  const name = data?.username ?? data?.email ?? data?.id ?? 'Guest'

  const logOutUser = () => {
    // Remove the persisted login
    localStorage.removeItem('loggedInUser')

    // If a parent-supplied changeUser function exists, call it to update state, otherwise reload
    if (typeof changeUser === 'function') {
      changeUser('')
    } else {
      window.location.reload()
    }
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>{name} </span></h1>
      <button onClick={logOutUser} className='bg-red-500 text-lg font-semibold px-5 py-2 rounded-3xl'>Log out</button>
    </div>
  )
}

export default Header
