import React from 'react'

function Button({
    children,
    type = "button",
    bgColor = "bg-blue-500",
    textColor = "text-white",
    className ="",
    ...props

}) {
  return (
    <button>
        className{`px-4 py-3 rounded-lg ${bgColor}`}
    </button>
  )
}

export default Button