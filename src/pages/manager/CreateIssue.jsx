import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useUserContext } from '../../context/UserContext';

const CreateIssue = () => {

  const options = ["LOW", "MEDIUM", "HIGH"]

  const {createIssue} = useAppContext();
  const {myProjectId} = useUserContext();

  const [issueDetails, setIssueDetails] = useState({title:"", description:"", priority:""});
  

  const handleChangeIssueDetails = (e)=>{
    e.preventDefault();
    setIssueDetails({...issueDetails,[e.target.name]:e.target.value});
  }

  const handleCreateIssue = (e)=>{
    e.preventDefault();
    createIssue(myProjectId, issueDetails);
    setIssueDetails({title:"", description:"", priority:""});
  }

  useEffect(()=>{
    
  }, [myProjectId])

  return (
    <div className="flex justify-center mt-10">
  <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
    <h2 className="text-2xl font-semibold text-gray-800 mb-6">
      Create New Issue
    </h2>

    <form onSubmit={handleCreateIssue} className="space-y-5">
      {/* Issue Title */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Issue Title
        </label>
        <input
          id="title"
          name="title"
          value={issueDetails.title}
          onChange={handleChangeIssueDetails}
          type="text"
          placeholder="Brief issue title"
          className="w-full h-10 rounded-lg px-3
                     bg-gray-100 border border-gray-300
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Issue Description
        </label>
        <textarea
          id="description"
          name="description"
          value={issueDetails.description}
          onChange={handleChangeIssueDetails}
          placeholder="Describe the issue clearly..."
          className="w-full h-24 rounded-lg px-3 py-2
                     bg-gray-100 border border-gray-300
                     resize-none
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition"
        />
      </div>

      {/* Priority */}
      <div>
        <label
          htmlFor="priority"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Priority
        </label>
        <select
          id="priority"
          name="priority"
          value={issueDetails.priority}
          onChange={handleChangeIssueDetails}
          className="w-full h-10 rounded-lg px-3
                     bg-gray-100 border border-gray-300
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition"
        >
          <option disabled value="">
            -- Select Priority --
          </option>
          {options.map((o, i) => (
            <option key={i} value={o}>
              {o}
            </option>
          ))}
        </select>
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
          Create Issue
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

export default CreateIssue
