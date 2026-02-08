import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const Register = () => {

  const [credentials, setCredentials] = useState({name:"", email:"", password:""});
  const {register} = useAuthContext();

  const handleRegister =  (e)=>{
    e.preventDefault();
    register(credentials);
    setCredentials({name:"", email:"", password:""});
  }


  return (
    <div className=' h-screen flex justify-center items-center'>
      <div className='bg-gray-300 w-110 h-100 rounded flex justify-center items-center'>
        <form className='flex flex-col items-center gap-y-5' onSubmit={handleRegister} action="">
          <h2 className='text-xl mt-4 font-semibold'>Register</h2>
          <div className='w-100 mt-4'>
            <input required value={credentials.name} onChange={(e)=>setCredentials({...credentials,name:e.target.value})} placeholder='Enter your name' className='bg-white px-2 py-1 rounded w-full' type="name" id='name' />
          </div>
          <div className='w-100 mt-4'>
            <input required value={credentials.email} onChange={(e)=>setCredentials({...credentials, email:e.target.value})} placeholder='Enter your email' className='bg-white px-2 py-1 rounded w-full' type="email" id='email' />
          </div>
          <div className='w-100 mt-4'>
            <input required value={credentials.password} onChange={(e)=>setCredentials({...credentials, password:e.target.value})} placeholder='Enter your password' className='bg-white px-2 py-1 rouded w-full' type="password" id='password' />
          </div>
         <div className='w-100 mt-4'>
          <input className='px-3 py-2 bg-green-500 w-full font-semibold cursor-pointer rounded hover:bg-green-700' type="submit" value="Register" />
         </div>
         <div>
          <span className='text-gray-600'>Already have an account <Link className='underline' to={"/login"}>login</Link> </span>
         </div>
         
        </form>
      </div>
    </div>
  )
}

export default Register
