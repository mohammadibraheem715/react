import React, { useState, useEffect } from 'react'
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth"

function App() {

  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
    .then((userData) => {
      if (userData) {
        dispatch(login({userData}))
    }
  else {
    dispatch(logout())
  }
  })
  .finally(() =>setLoading(false))
  }, [])

  return (
    <>
    
    </>
  )
}

export default App
