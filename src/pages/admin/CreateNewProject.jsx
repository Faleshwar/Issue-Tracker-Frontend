import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext';
import { useAuthContext } from '../../context/AuthContext';
import Loader from '../../components/Loader';

const CreateNewProject = () => {

  const [projectDetails, setProjectDetails] = useState({ name: "", description: "" });
  const {createProject} = useAppContext();


  const handleChangeDetails = (e) => {
    e.preventDefault();
    setProjectDetails({ ...projectDetails, [e.target.name]: e.target.value });
  }

  const handleCreateProject = (e)=>{
    e.preventDefault();
    createProject(projectDetails);
    setProjectDetails({name:"", description:""});
  }



  return (
    <div className="flex justify-center mt-10">
  <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
    <h2 className="text-2xl font-semibold text-gray-800 mb-6">
      Create New Project
    </h2>

    <form onSubmit={handleCreateProject} className="space-y-5">
      {/* Project Name */}
      <div>
        <label
          htmlFor="projectName"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Project Name
        </label>
        <input
          id="projectName"
          name="name"
          value={projectDetails.name}
          onChange={handleChangeDetails}
          type="text"
          placeholder="Enter project name"
          className="w-full h-10 rounded-lg px-3
                     bg-gray-100 border border-gray-300
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="projectDescription"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Project Description
        </label>
        <textarea
          id="projectDescription"
          name="description"
          value={projectDetails.description}
          onChange={handleChangeDetails}
          placeholder="Describe the project..."
          className="w-full h-24 rounded-lg px-3 py-2
                     bg-gray-100 border border-gray-300
                     resize-none
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition"
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-5 py-2 rounded-lg text-sm font-semibold
                     bg-green-600 text-white
                     hover:bg-green-700
                     focus:ring-2 focus:ring-green-400
                     transition"
        >
          Create Project
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

export default CreateNewProject
