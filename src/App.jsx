import React, { useEffect } from "react"
import Home from "./pages/Home/Home"
import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login/Login"
import Player from "./pages/Player/Player"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase"
import "react-toastify/dist/ReactToastify.css"
import { ToastContainer } from "react-toastify"
import { useDispatch } from "react-redux"
import { setUser } from "./redux/slices/authSlice"

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
          })
        )
      } else {
        dispatch(setUser(null))
      }
    })

    return () => unsubscribe()
  }, [dispatch])

  return (
    <div className="w-full">
      <ToastContainer theme="dark" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </div>
  )
}

export default App
import React, { useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { onAuthStateChanged } from "firebase/auth"
import { ToastContainer } from "react-toastify"

import Home from "./pages/Home/Home"
import Login from "./pages/Login/Login"
import Player from "./pages/Player/Player"

import { auth } from "./firebase"
import { setUser } from "./redux/slices/authSlice"

import "react-toastify/dist/ReactToastify.css"

const App = () => {
  const dispatch = useDispatch()
  const { user, loading } = useSelector((state) => state.auth)

  // Sync Firebase auth -> Redux
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
          })
        )
      } else {
        dispatch(setUser(null))
      }
    })

    return () => unsubscribe()
  }, [dispatch])

  // ⛔ IMPORTANT: wait until auth check is done
  if (loading) {
    return null // or spinner
  }

  return (
    <div className="w-full">
      <ToastContainer theme="dark" />

      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />

        {/* Home */}
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" replace />}
        />

        {/* Player */}
        <Route
          path="/player/:id"
          element={user ? <Player /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </div>
  )
}

export default App
