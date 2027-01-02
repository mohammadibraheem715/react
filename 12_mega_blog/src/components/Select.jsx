import React, {userId} from 'react'

function Select({
    options,
    label,
    className,
    ...props
}, ref) {
    const id = userId()
  return (
    <div className = "w-full">
    {label && <label htmlFor= {id} 
classname=""></label>}
   
  )
}