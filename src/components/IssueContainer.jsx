import React from 'react'

const IssueContainer = ({issue}) => {
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData("issueId", issue.id)}
      className="bg-white rounded-md p-3 shadow cursor-grab active:cursor-grabbing"
    >
      <div className="text-sm font-medium">{issue.title}</div>

      <div className="text-xs text-gray-500 mt-1">
        {issue.id} • {issue.assignee}
      </div>

      <span
        className={`inline-block mt-2 text-xs px-2 py-1 rounded
        ${
          issue.priority === "HIGH"
            ? "bg-red-100 text-red-600"
            : "bg-yellow-100 text-yellow-600"
        }`}
      >
        {issue.priority}
      </span>
    </div>
  )
}

export default IssueContainer
