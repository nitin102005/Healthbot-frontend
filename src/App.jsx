import React from 'react'
// import Aurora from './components/Aurora'
import Home from './components/Home'
import ChatbotPage from './components/ChatbotPage'
import Advance from './components/Advance'
import { Routes, Route, useNavigate } from 'react-router-dom'

const App = () => {
  const navigate = useNavigate()

  const handleTryChatbot = () => {
    navigate('/chatbot')
  }

  const handleGoHome = () => {
    navigate('/')
  }

  return (
    <>
      <Routes>
        <Route 
          path="/" 
          element={
            <div className="relative h-screen w-screen overflow-hidden bg-[#0B0F19] ">
              {/* Aurora background */}
              {/* <Aurora /> */}
              {/* Foreground content */}
              <div className="relative z-10">
                <Home onTryChatbot={handleTryChatbot} />
              </div>
            </div>
          } 
        />
        <Route 
          path="/chatbot" 
          element={
            <div className="relative h-screen w-screen overflow-hidden bg-[#0B0F19] ">
              {/* Aurora background */}
              {/* <Aurora /> */}
              {/* Chatbot page content */}
              <div className="relative z-10">
                <ChatbotPage onGoHome={handleGoHome} />
              </div>
            </div>
          } 
        />
        <Route path="/advance/*" element={<Advance />} />
      </Routes>
    </>
  )
}

export default App