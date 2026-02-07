import React, { useState } from 'react'


const CommentItem = ({comment, level=0}) => {

    const [isExpanded, setIsExpanded] = useState(false);

    const dateFormatter = (date)=>{
      const dateTime = new Date(date);
      const curr = new Date();
      const diffInSeconds = Math.floor((curr.getTime() - dateTime.getTime())/ 1000);
      if(diffInSeconds < 60){
        return `${diffInSeconds} seconds ago`;
      }else if(diffInSeconds < 60*60){
        return `${Math.floor(diffInSeconds/60)} minutes ago`;
      }else if(diffInSeconds < 60*60*24){
        return `${Math.floor(diffInSeconds/3600)} hours ago`;
      }else if(diffInSeconds < 60*60*24*7){
        return `${Math.floor(diffInSeconds/86400)} days ago`;
      }else if(diffInSeconds < 60*60*24*30){
        return `${Math.floor(diffInSeconds/(60*60*24*7))} weeks ago`;
      }else if(diffInSeconds < 60*60*24*365){
        return `${Math.floor(diffInSeconds/(60*60*24*30))} months ago`;
      }else if(diffInSeconds < 60*60*24*365*10 ){
        return `${Math.floor(diffInSeconds/(60*60*24*365))} years ago`
      }
    }

  return (
    <div className="mt-4">
  {/* Comment Card */}
  <div className="
    bg-white
    border border-gray-200
    rounded-2xl
    p-4
    shadow-sm
    hover:shadow-md
    transition
  ">
    {/* Header */}
    <div className="flex items-start gap-3 mb-3">
      <div className="
        h-9 w-9
        rounded-full
        bg-gradient-to-br from-blue-500 to-indigo-500
        flex items-center justify-center
        text-white
        font-semibold
        text-xs
        shrink-0
      ">
        {comment.username?.charAt(0).toUpperCase()}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-gray-900">
            {comment.username}
          </h4>
          <span className="text-[10px] text-gray-400">
            • {dateFormatter(comment.createdAt)}
          </span>
        </div>
      </div>
    </div>

    {/* Body */}
    <p className="text-sm text-gray-700 leading-relaxed">
      {comment.text}
    </p>
  </div>

  {/* Replies */}
  {comment.replies && comment.replies.length > 0 && (
    <div className="
      ml-5 md:ml-8
      mt-3
      pl-4
      border-l-2
      border-gray-200
    ">
      {comment.replies.map((reply) => (
        <CommentItem key={reply.id} comment={reply} />
      ))}
    </div>
  )}
</div>

    
  )
}

export default CommentItem
