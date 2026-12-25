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
}
      <input
      type={type}
      className= {`px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${className}`}
      ref= {ref}
      {...props}
      id={id}
      />
    </div>
  )
})

export default Input