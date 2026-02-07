import React, { useEffect, useState } from 'react'
import KanbanColumn from './KanbanColumn';
import { useAppContext } from '../context/AppContext';

const Kanban = () => {

    const {assignedIssues, getAssignedIssues, changeIssueStatus, setAssignedIssues} = useAppContext();

   

const STATUSES = [
  { key: "TO_DO", label: "To Do" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "REVIEW", label: "Review" },
  { key: "DONE", label: "Done" },
];


    useEffect(()=>{
        getAssignedIssues();
    }, [])

    const onDropBug = (issueId, statusKey)=>{
        setAssignedIssues((assignedIssues.map(i=>(i.id==issueId? {...i, issueStatus: statusKey}: i))))
        changeIssueStatus(issueId, statusKey);
        //console.log(bugs);
    }

    

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-xl font-semibold mb-4">Bug Tracker</h1>

        
      <div className="grid grid-cols-4 gap-4">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status.key}
            status={status}
            issues={assignedIssues.filter((b) => b.issueStatus === status.key)}
            onDropBug={onDropBug}
          />
        ))}
      </div>
    </div>
  )
}

export default Kanban
