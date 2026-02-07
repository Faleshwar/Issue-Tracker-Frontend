import React from 'react'
import IssueContainer from './IssueContainer';

const KanbanColumn = ({status, issues, onDropBug}) => {
  return (
    <div
      className="bg-gray-200 rounded-lg p-3"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const issueId = e.dataTransfer.getData("issueId");
        onDropBug(issueId, status.key);
      }}
    >
      <h2 className="font-semibold mb-3">{status.label}</h2>


      <div className="space-y-3">
        {issues.map((issue) => (
          <IssueContainer key={issue.id} issue={issue} />
        ))}
      </div>
    </div>
  )
}

export default KanbanColumn
