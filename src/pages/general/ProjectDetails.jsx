import React, { useEffect, useState } from 'react'
import { useUserContext } from '../../context/UserContext'
import { useAppContext } from '../../context/AppContext';

const ProjectDetails = () => {

    const {myProjectId} = useUserContext();
    const [project, setProject] = useState();
    const {getProjectDetails, myProject} = useAppContext();

    useEffect(()=>{
        if(myProjectId){
            getProjectDetails(myProjectId);
        }
    },[myProjectId])

  return (
    <div className="p-6 max-w-4xl mx-auto">
  {/* Header */} 
  <div className="mb-6">
    <h1 className="text-3xl font-bold text-gray-800">{myProject.name}</h1>
    <p className="text-sm text-gray-500 mt-1">
      Project ID: <span className="font-medium">{myProject.id}</span>
    </p>
  </div>

  {/* Details Card */}
  <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
    
    {/* Description */}
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-1">Description</h2>
      <p className="text-gray-600">{myProject.description}</p>
    </div>

    {/* Status */}
    <div className="flex items-center gap-2">
      <h2 className="text-lg font-semibold text-gray-700">Status:</h2>
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          myProject.status === "Active"
            ? "bg-green-100 text-green-800"
            : myProject.status === "Completed"
            ? "bg-blue-100 text-blue-800"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {myProject.status}
      </span>
    </div>

    {/* Created At */}
    <div className="flex gap-2">
      <h2 className="text-lg font-semibold text-gray-700">Created At:</h2>
      <p className="text-gray-600">{new Date(myProject.createdAt).toLocaleDateString()}</p>
    </div>

    {/* Project Owner */}
    <div className="flex gap-2 items-center">
      <h2 className="text-lg font-semibold text-gray-700">Project Owner:</h2>
      <p className="text-gray-600 font-medium">{myProject.projectOwner}</p>
    </div>
  </div>
</div>

  )
}

export default ProjectDetails
