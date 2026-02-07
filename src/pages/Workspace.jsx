import { useState } from "react";
import Button from "../components/Button";
import Sidebar from "../components/Sidebar";
import { useAuthContext } from "../context/AuthContext"
import IssueFilterBar from "../components/IssueFilterBar";
import { Outlet } from "react-router-dom";




const Workspace = ({role}) => {

  const [isOpen, setIsOpen] = useState(false);

  const {logout} = useAuthContext();

  return (

    <div className='flex'>
      <Sidebar role={role}/>
      <div className='ml-60 flex-1 min-h-screen bg-gray-100'>
        <main className='px-2'>
            <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default Workspace