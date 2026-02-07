import React from 'react'

const Button = ({btnText}) => {
  return (
    <button className='px-3 w-full py-2 bg-amber-400 text-black font-semibold cursor-pointer rounded hover:bg-amber-600'>
        {btnText}
    </button>
  )
}

export default Button
