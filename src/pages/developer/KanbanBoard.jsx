import React from 'react'

const KanbanBoard = () => {
  return (
    <div className='m-4'>

      {/* Kanban Board */}
      <div className='flex'>
        <div className='flex-1 border-4 border-amber-200 min-h-screen w-full flex flex-col items-center gap-5'>
          {/* Header */}
          <h3 className='text-center w-full bg-blue-500 mb-4 text-white font-bold text-xl'>TODO</h3>

          {/* Items */}
          <div className='w-80 h-60 bg-gray-400'></div>
          
        </div>
        <div className='flex-1 border-4 border-amber-200 min-h-screen w-full flex flex-col items-center gap-5'>
          {/* Header */}
          <h3 className='text-center w-full bg-yellow-500 mb-4 text-white font-bold text-xl'>IN PROGRESS</h3>

          {/* Items */}
          <div className='w-80 h-60 bg-gray-400'></div>
          <div className='w-80 h-60 bg-gray-400'></div>
           
        </div>
        <div className='flex-1 border-4 border-amber-200 min-h-screen w-full flex flex-col items-center gap-5 overflow-scroll'>
          {/* Headers */}
          <h3 className='text-center w-full bg-green-500 mb-4 text-white font-bold text-xl'>DONE</h3>

          {/* Items */}
          <div className='w-80 h-60 bg-gray-400 rounded'></div>
           
        </div>
      </div>
    </div>
  )
}

export default KanbanBoard
