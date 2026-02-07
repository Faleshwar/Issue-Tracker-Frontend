import React, { useEffect, useState } from 'react'
import avataaars from '../../assets/avataaars.png'
import { useAppContext } from '../../context/AppContext'
import { useUserContext } from '../../context/UserContext';
import Modal from '../../components/Modal';
import { jwtDecode } from 'jwt-decode';
import { useAuthContext } from '../../context/AuthContext';

const Team = () => {


  const { getProjectMembers, projectMembers, issues, projectIssues, assignIssue } = useAppContext();
  const { myProjectId, loading } = useUserContext();
  const {role} = useAuthContext();
  


  const [selectedUserId, setSelectedUserId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);


  const handleOpenDailog = (e, userId)=>{
    e.preventDefault();
    setSelectedUserId(userId);
    if(myProjectId){
      projectIssues(myProjectId);
    }
    setIsOpen(true);
  }

  const handleAssignIssue = (e, issueId)=>{
    e.preventDefault();
    if(myProjectId){
      assignIssue(myProjectId, issueId, selectedUserId);
    }
  }

  


  useEffect(() => {
    if (myProjectId) {
      getProjectMembers(myProjectId);
    }
  }, [myProjectId, role])

  if (loading) return <div>Loading...</div>




  return (
   <div className="p-6 flex flex-col gap-4">
  {/* Project Members List */}
  {projectMembers &&
    projectMembers.map((p) => (
      <div
        key={p.id}
        className="flex items-center justify-between bg-white border border-gray-200 
                   shadow-sm rounded-2xl p-4 gap-4 hover:shadow-md transition-shadow"
      >
        {/* Avatar */}
        <div className="flex-shrink-0">
          <img
            src={avataaars}
            alt={p.name}
            className="h-12 w-12 rounded-full bg-gray-100 object-cover"
          />
        </div>

        {/* Name & Email */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
          <p className="text-xs text-gray-500 truncate">{p.email}</p>
        </div>

        {/* Created At */}
        <div className="w-28 text-center">
          <p className="text-xs text-gray-500 font-medium">12 DEC 2025</p>
        </div>

        {/* Role */}
        <div className="w-24 text-center">
          <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full
                           bg-purple-100 text-purple-800 border border-purple-200">
            {p.userRole}
          </span>
        </div>

        {/* Status */}
        <div className="w-24 text-center">
          <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full
                           bg-green-100 text-green-800 border border-green-200">
            Active
          </span>
        </div>

        {/* Assign Issue Button */}
        <div className="w-36 text-center">
          <button
            onClick={(e) => handleOpenDailog(e, p.id)}
            className="px-3 py-1.5 text-sm font-semibold rounded-lg
                       bg-blue-500 text-white
                       hover:bg-blue-600 transition-colors"
          >
            Assign Issue
          </button>
        </div>
      </div>
    ))}

  {/* Modal */}
  <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
    <h2 className="text-xl font-bold mb-4 text-gray-800">Assign Issues</h2>
    <div className="flex flex-col gap-3 max-h-96 overflow-y-auto">
      {issues &&
        issues.map((i) => (
          <div
            key={i.id}
            className="flex items-center justify-between bg-gray-100 border border-gray-200
                       rounded-lg p-3 hover:bg-gray-200 transition-colors"
          >
            <p className="truncate text-gray-700">{i.title}</p>
            <button
              onClick={(e) => handleAssignIssue(e, i.id)}
              className="px-3 py-1.5 text-sm font-semibold rounded-lg
                         bg-green-500 text-white
                         hover:bg-green-600 transition-colors"
            >
              Assign
            </button>
          </div>
        ))}
    </div>
  </Modal>
</div>

  )
}

export default Team
