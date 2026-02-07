import  { useEffect, useState} from 'react'
import avataaars from "../../assets/avataaars.png"
import { useAppContext } from '../../context/AppContext';
import {useAuthContext} from '../../context/AuthContext'
import Modal from '../../components/Modal';


const Users = () => {
  

  const {getUsers, users, deleteUser, updateRole} = useAppContext();
 
  const roles = [
    {name:"Admin", value:"ADMIN"},
    {name:"Manager", value:"MANAGER"},
    {name:"Developer", value:"DEVELOPER"},
  ]

  const [userRole, setUserRole] = useState("");
  const handleDeleteUser = async (e, userId)=>{
    e.preventDefault();
    deleteUser(userId);
    setDeleteModal(false);
  }

  const handleChangeRole = (e, userId)=>{
    e.preventDefault();
    updateRole(userId, userRole);
    setRoleModal(false);
  }

  useEffect(()=>{
    getUsers();
  }, [])

  const [deleteModal, setDeleteModal] = useState(false);
  const [roleModal, setRoleModal] = useState(false);

  const [selectedUserId, setSelectedUserId] = useState(null);

 
  
  return (
    <div className="p-6 bg-gray-50">
  <div className="flex flex-col gap-3">
    {users &&
      users.map((u) => (
        <div
          key={u.id}
          className="flex items-center justify-between
                     bg-white border border-gray-200
                     rounded-xl px-4 py-3
                     shadow-sm hover:shadow-md
                     transition-shadow duration-200"
        >
          {/* Avatar + Name */}
          <div className="flex items-center gap-4 w-[220px]">
            <img
              src={avataaars}
              alt=""
              className="h-10 w-10 rounded-full bg-gray-100"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {u.name}
              </p>
              <p className="text-xs text-gray-500 truncate max-w-[150px]">
                {u.email}
              </p>
            </div>
          </div>

          {/* Created at */}
          <div className="w-[120px]">
            <p className="text-xs text-gray-500 font-medium">
              12 Dec 2025
            </p>
          </div>

          {/* Role */}
          <div className="w-[110px]">
            <span className="inline-block text-xs font-semibold
              px-2 py-1 rounded-full
              bg-purple-500/20 text-purple-600
              border border-purple-500/30">
              {u.userRole}
            </span>
          </div>

          {/* Status */}
          <div className="w-[90px]">
            <span className="inline-block text-xs font-semibold
              px-2 py-1 rounded-full
              bg-green-500/20 text-green-600
              border border-green-500/30">
              Active
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 w-[170px] justify-end">
            <button onClick={(e)=>{setSelectedUserId(u.id); setRoleModal(true)}} className="text-xs font-semibold px-3 py-1.5 rounded-md
              bg-amber-500/20 text-amber-600
              hover:bg-amber-500 hover:text-white transition-colors">
              Change Role
            </button>
            <button onClick={(e)=>{setSelectedUserId(u.id); setDeleteModal(true)}} className="text-xs font-semibold px-3 py-1.5 rounded-md
              bg-red-500/20 text-red-600
              hover:bg-red-500 hover:text-white transition-colors">
              Delete
            </button>
          </div>
        </div>
      ))}
  </div>

  <Modal isOpen={deleteModal} onClose={()=>setDeleteModal(false)}>
    
    {/* Title */}
    <h2 className="text-lg font-semibold text-gray-800">
      Delete User
    </h2>

    {/* Message */}
    <p className="mt-2 text-sm text-gray-600">
      Are you sure you want to delete this user? This action cannot be undone.
    </p>

    {/* Buttons */}
    <div className="mt-6 flex justify-end gap-3">
      <button
        onClick={() => setDeleteModal(false)}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
      >
        Cancel
      </button>

      <button onClick={(e)=>handleDeleteUser(e, selectedUserId)}
        className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 transition"
      >
        Delete
      </button>
  </div>
  </Modal>

      

  <Modal isOpen={roleModal} onClose={()=>setRoleModal(false)}>
     {/* Title */}
    <h2 className="text-lg font-semibold text-gray-800">
      Change User Role
    </h2>

    {/* Message */}
    <p className="mt-2 text-sm text-gray-600">
      Are you sure you want to change this user’s role? This will affect their permissions.
    </p>

    <div className="mt-4">
      <label className="mb-1 block text-sm font-medium text-gray-700">
        User Role
      </label>
      <select value={userRole} onChange={(e)=>setUserRole(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                   focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
      >
        <option value="">--Select Role--</option>
        {roles.map(r=>(
          <option key={r.name} value={r.value}>{r.name}</option>
        ))}
      </select>
    </div>

    {/* Buttons */}
    <div className="mt-6 flex justify-end gap-3">
      <button
        onClick={() => setRoleModal(false)}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
      >
        Cancel
      </button>

      <button onClick={(e)=>handleChangeRole(e, selectedUserId)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 transition"
      >
        Confirm
      </button>
    </div>
  </Modal>
</div>

  )
}

export default Users
