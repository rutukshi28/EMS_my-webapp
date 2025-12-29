import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    //jaise hi form submit hoga handle login call hoga
    handleLogin(email, password)
    setEmail('')
    setPassword('')
    
  }
  

  return (
    <div className='flex h-screen w-screen items-center justify-center '>
      <div className='border-2 rounded-xl border-emerald-600 p-20 '>
        <form 
          onSubmit={(e) =>{
            submitHandler(e)
          }}
          className='flex flex-col items-center justify-center gap-6'>
          <input
           value={email}
           onChange={( e) => {
              setEmail(e.target.value)
           }}
           required 
           className='placeholder:text-gray-400 border-2  border-emerald-600 rounded-full py-3 px-5 text-xl outline-none bg-transparent' type="email" placeholder='Enter your email' />
          <input 
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
          }}
           required 
           className=' placeholder:text-gray-400 border-2  border-emerald-600 rounded-full py-3 px-5 text-xl outline-none bg-transparent' type="password" placeholder='Enter passeord' />
          <button className='mt-5 text-white outline-none rounded-full py-3 px-5 bg-emerald-600' >Log in</button>
        </form>

      </div>
      
    </div>
  )
}

export default Login
