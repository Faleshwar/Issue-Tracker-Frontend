import React, { useState } from 'react'
import Modal from './Modal';

const AddMemberForm = () => {

    const [isOpen, setIsOpen] = useState(false);

    const [username, setUsername] = useState("");


    const handleChange = (e)=>{
        e.preventDefault();
        setUsername(e.target.value);
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log("Form submitted "+username);
        setIsOpen(false);
    }

  return (
    <div className='p-6'>

        <button className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700' onClick={()=>setIsOpen(true)}>Add</button>

        <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)}>
        <h2 className='text-xl font-semibold mb-4'>User Form</h2>
        <form onSubmit={handleSubmit} action="">
            <input value={username} onChange={handleChange} required type="text" placeholder='Enter user name' className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <button type='button' onClick={()=>setIsOpen(false)} className='px-4 py-2 rounded border border-gray-300 hover:bg-gray-100'>Cancel</button>
            <button type='button' className='px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700'>Search</button>
        </form>
    </Modal>
    </div>
  )
}

export default AddMemberForm
