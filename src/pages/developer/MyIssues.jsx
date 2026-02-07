import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useNavigate } from 'react-router-dom';
import IssueCard from '../../components/IssueCard';

const MyIssues = () => {

  const {assignedIssues, getAssignedIssues} = useAppContext();
  const navigate = useNavigate();


  const handleOpenComment = (e, issueId)=>{
    e.preventDefault();
    navigate(`/comment/${issueId}`);
  }
    

  useEffect(()=>{
    getAssignedIssues();
  },[])



  return (
    <div className='flex py-10 flex-wrap justify-center gap-8'>
      {assignedIssues && assignedIssues.map((issue)=>(
        <IssueCard key={issue.id} issue={issue}/>
      ))}
    </div>
  )
}

export default MyIssues
