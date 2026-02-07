import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const IssueCard = ({issue}) => {

    const navigate = useNavigate();

    const {role} = useAuthContext();
    

    const handleOpenComment = (e, issueId)=>{
    e.preventDefault();
    navigate(`/comment/${issueId}`);
  }

  const statusStyles = {
  TO_DO: "bg-gray-400/20 text-gray-400 border border-gray-400/30",
  IN_PROGRESS: "bg-blue-400/20 text-blue-400 border border-blue-400/30",
  REVIEW: "bg-amber-400/20 text-amber-400 border border-amber-400/30",
  DONE: "bg-green-400/20 text-green-400 border border-green-400/30",
};

  return (
    <div
          key={issue.id}
          className="w-80 bg-gray-900 rounded-xl border border-gray-800
                     shadow-md hover:shadow-xl transition-shadow duration-300
                     text-gray-300 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-800">
            <h3 className="text-lg font-semibold text-white line-clamp-1">
              {issue.title}
            </h3>
          </div>

          {/* Description */}
          <div className="p-4 flex-1 text-sm text-gray-400 leading-relaxed line-clamp-3">
            {issue.description}
          </div>

          {/* Status */}
          <div className="px-4">
            <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full
      ${statusStyles[issue.issueStatus] || "bg-gray-300 text-gray-700"}`}>
              {issue.issueStatus}
            </span>
          </div>

          {/* Footer */}
          <div className="p-4 mt-3 flex items-center justify-between">
            {role==="manager" && (issue.assignee? <span className="text-xs text-gray-500">
              Assigned to <span className="text-gray-300">{issue.assignee}</span>
            </span>: "Not assigned yet")}
                {role==="developer" && <span className="text-xs text-gray-500">
              Assigned by <span className="text-gray-300">{issue.reporterName}</span>
            </span>}


            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full
              ${
                issue.priority === "HIGH"
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : issue.priority === "MEDIUM"
                  ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                  : "bg-green-500/20 text-green-400 border border-green-500/30"
              }`}
            >
              {issue.priority}
            </span>
          </div>

          {/* Action */}
          <div className="px-4 pb-4">
            <button
              onClick={(e) => handleOpenComment(e, issue.id)}
              className="w-full text-sm font-semibold px-3 py-2 rounded-lg
                         bg-gray-800 text-gray-200 border border-gray-700
                         hover:bg-blue-600 hover:border-blue-500 hover:text-white
                         transition-colors duration-200"
            >
              View Comments
            </button>
          </div>
        </div>
  )
}

export default IssueCard
