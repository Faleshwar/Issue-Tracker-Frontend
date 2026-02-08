import { useState } from 'react';
import Button from '../components/Button';
import { useAuthContext } from '../context/AuthContext'
import { Link } from 'react-router-dom';

const Login = () => {

  const [credentials, setCredentials] = useState({email:"", password:""});
  const {login} = useAuthContext();

  const handlLogin =  (e)=>{
    e.preventDefault();
    login(credentials);
    setCredentials({email:"", password:""});
  }
    

  return (
    <div className=' h-screen flex justify-center items-center'>
      <div className='bg-gray-300 w-110 h-80 rounded flex justify-center items-center'>
        <form className='flex flex-col items-center gap-y-5' onSubmit={handlLogin} action="">
          <h2 className='text-xl mt-4 font-semibold'>Login</h2>
          <div className='w-100 mt-4'>
            <input required value={credentials.email} onChange={(e)=>setCredentials({...credentials, email:e.target.value})} placeholder='Enter your email' className='bg-white px-2 py-1 rounded w-full' type="email" id='email' />
          </div>
          <div className='w-100 mt-4'>
            <input required value={credentials.password} onChange={(e)=>setCredentials({...credentials, password:e.target.value})} placeholder='Enter your password' className='bg-white px-2 py-1 rouded w-full' type="password" id='password' />
          </div>
         <div className='w-100 mt-4'>
          <input className='px-3 py-2 bg-green-500 w-full font-semibold cursor-pointer rounded hover:bg-green-700' type="submit" value="Login" />
         </div>
         <div>
          <span className='text-gray-600'>Not have an account <Link className='underline' to={"/register"}>register</Link> </span>
         </div>
        </form>
      </div>
    </div>
  )
}

export default Login
