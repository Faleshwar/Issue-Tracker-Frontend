import React from 'react'

const Modal = ({isOpen, onClose, children}) => {

    if(!isOpen)return null;

  return (
    <div className='fixed inset-0 flex items-center justify-center z-50'>
      {/* Overlay */}
       <div className='absolute inset-0 bg-black opacity-50' onClick={onClose}></div>

       {/* Modal content */}
       <div className='bg-white rounded-lg shadow-lg p-6 z-10 w-full max-w-md'>{children}</div>
    </div>
  )
}

export default Modal
