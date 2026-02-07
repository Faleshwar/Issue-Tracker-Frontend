import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import CommentItem from './CommentItem';
import { useAppContext } from '../../context/AppContext';

const Comment = () => {

    const param = useParams();

    const {createComment, getIssueComments, issueComments} = useAppContext();


    const [commentText, setCommentText] = useState("");
  


useState(()=>{
    getIssueComments(param.issueId)
},[param.issueId])

const handleCreateComment = (e)=>{
  e.preventDefault();
  createComment(param.issueId, {commentText: commentText.trim()});
  setCommentText("");
}


   
  return (
    <>
      {issueComments && issueComments.map((comment)=>(
        <CommentItem key={comment.id} comment={comment}/>
      ))}

      <div className='mt-5 fixed bottom-0 right-5 w-300 mb-5'>
        <form onSubmit={handleCreateComment} action="" className='w-full gap-3 mt-5'>
          <textarea className='border border-gray-600 w-full px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500' value={commentText} onChange={(e)=>setCommentText(e.target.value)} type="text" placeholder='Write comment' />
          <button disabled={!commentText.trim()} type="submit" className='px-2 py-1 bg-blue-500 rounded text-white mt-2 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer'>Comment</button>
        </form>
      </div>
    </>
  )
}

export default Comment
