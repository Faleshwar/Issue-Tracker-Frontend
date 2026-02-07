import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useUserContext } from '../../context/UserContext';
import { useAuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import IssueCard from '../../components/IssueCard';

const Issues = () => {
  
  const {issues, projectIssues} = useAppContext();
  const {myProjectId} = useUserContext();
  const {role} = useAuthContext();
  const navigate = useNavigate();

  const handleOpenComment = (e, issueId)=>{
    e.preventDefault();
    navigate(`/comment/${issueId}`);
  }

  useEffect(()=>{
    if(myProjectId){
       projectIssues(myProjectId);
    }
  }, [myProjectId, role])

  return (
     <div className='flex py-10 scroll-auto flex-wrap justify-center items-center gap-10'>
        {issues && issues.map((issue)=>(
          <IssueCard key={issue.id} issue={issue}/>
        ))}
        {(!issues || issues.length === 0) && <div>There is no issues on this project</div>}
      </div>
  )
}

export default Issues
