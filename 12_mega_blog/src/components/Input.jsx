import React, {useId} from 'react'

const Input = React.forwardRef(function Input({
  label,
  type = "text",
  className = "",
  ...props
}, ref){
  const id = useId()
  return (
    <div className= "w-full">
      {label && <label
      className="block text-sm font-medium text-gray-700"
      htmlFor={id}>
        {label}
      </label>
    </div>
  )
})

export default Input