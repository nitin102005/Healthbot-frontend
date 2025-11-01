import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Stethoscope,
  Mic,
  Sparkles,
  Heart,
  Brain,
  Apple,
  Search,
  Send,
} from "lucide-react";

const Home = ({ onTryChatbot }) => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can I help you today? 😊",
      isUser: false,
      timestamp: "2:30 PM",
    },
    {
      id: 2,
      text: "I'm experiencing some symptoms",
      isUser: true,
      timestamp: "2:31 PM",
    },
    {
      id: 3,
      text: "I understand you're not feeling well. Can you tell me more about your symptoms? I'm here to help guide you.",
      isUser: false,
      timestamp: "2:31 PM",
    },
    {
      id: 4,
      text: "Headache Relief",
      isUser: true,
      timestamp: "2:32 PM",
    },
    {
      id: 5,
      text: "I see you’re experiencing a headache. Here are some tips to relieve it: stay hydrated, rest in a dark room, and try gentle stretches.",
      isUser: false,
      timestamp: "2:33 PM",
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  return (
    <>
      <div className="min-h-screen px-20 py-13 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-4">
        {/* Main Card Container */}
        <div className="w-full mx-auto px-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          {/* Navbar */}
          <div className="navbar bg-white/90 backdrop-blur-sm px-8 py-4 border-b border-green-100">
            <div className="flex items-center justify-between w-full">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Stethoscope className="text-white w-5 h-5" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                  HEALTHMITRA
                </span>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center space-x-8">
                {["Home", "About", "Symptoms", "Consult", "Profile"].map(
                  (link) => (
                    <a
                      key={link}
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-all duration-300 font-medium hover:scale-105"
                    >
                      {link}
                    </a>
                  )
                )}
              </div>

              {/* Settings Button */}
              <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-300 font-medium transform hover:-translate-y-0.5">
                Settings
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row min-h-[600px]">
            {/* Left Content Panel */}
            <div className="lg:w-1/2 p-8 flex flex-col gap-2 mb-8 justify-center">
              <div>
                <h1 className="text-4xl lg:text-6xl leading-tight font-bold bg-gradient-to-r from-gray-800 to-green-700 bg-clip-text text-transparent mb-6">
                  Your Personal <br /> Health Assistant
                </h1>
                <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                  Experience and focus on your health <br /> with our
                  comprehensive medical assistance platform.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 mb-10">
                {/* Start Chat Button */}
                <button
                  onClick={onTryChatbot}
                  className="relative bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" /> Start Chat
                  </span>
                </button>

                {/* Explore Topics Button */}
                <button 
                  onClick={() => navigate('/advance')}
                  className="relative border-2 border-green-500 text-green-600 px-8 py-4 rounded-2xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                  <span className="relative group-hover:text-white transition-colors duration-300">
                    Advanced Consultation
                  </span>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs">f</span>
                  </div>
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs">i</span>
                  </div>
                </div>
                <span>Privacy & Security</span>
              </div>
            </div>

            {/* Right Chat Panel */}
            <div className="lg:w-[30vw] pb-2 mt-2 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 h-[74vh] flex flex-col shadow-inner border border-green-200/50">
              {/* Chat Header */}
              <div className="flex items-center rounded-t-xl px-3 bg-gradient-to-r from-gray-800 to-gray-900 py-2 space-x-2 mb-3 shadow-lg">
                <div className="relative">
                  <div className="w-7 h-7 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                    <Stethoscope className="w-3 h-3 text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full border border-gray-800 animate-pulse"></div>
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-white text-base">
                    CareMate
                  </span>
                  <p className="text-green-300 text-xs">AI Health Assistant</p>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 text-xs">Online</span>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 space-y-7 px-3 mb-3 overflow-hidden">
                {messages.slice(-3).map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`flex items-end space-x-2 max-w-xl ${
                        message.isUser ? "flex-row-reverse space-x-reverse" : ""
                      }`}
                    >
                      {!message.isUser && (
                        <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <Stethoscope className="w-3 h-3 text-white" />
                        </div>
                      )}

                      <div
                        className={`px-3 py-3 rounded-xl shadow-md ${
                          message.isUser
                            ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-br-sm"
                            : "bg-white text-gray-800 rounded-bl-sm border border-green-100"
                        }`}
                      >
                        <p className="text-xs leading-relaxed">
                          {message.text}
                        </p>
                      </div>

                      {message.isUser && (
                        <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <User className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="space-y-2 px-3">
                <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-lg space-x-2 shadow-md border border-green-200/50">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    disabled
                    placeholder="Type message..."
                    className="flex-1 px-3 py-2 text-sm rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-700 placeholder-gray-400"
                  />
                  <button className="p-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg hover:shadow-md transition-all duration-200 transform hover:scale-105">
                    <Mic className="w-3 h-3 text-white" />
                  </button>
                </div>

                {/* Quick Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      name: "Common Cold",
                      desc: "Symptoms & Relief",
                      icon: <Brain className="w-5 h-5 text-white" />,
                      color: "from-blue-400 to-blue-500 border-blue-100",
                    },
                    {
                      name: "Headache Relief",
                      desc: "Quick Solutions",
                      icon: <Heart className="w-5 h-5 text-white" />,
                      color: "from-red-400 to-pink-500 border-red-100",
                    },
                    {
                      name: "Nutrition Tips",
                      desc: "Healthy Living",
                      icon: <Apple className="w-5 h-5 text-white" />,
                      color: "from-green-400 to-emerald-500 border-green-100",
                    },
                    {
                      name: "Find Doctor",
                      desc: "Near You",
                      icon: <Search className="w-5 h-5 text-white" />,
                      color: "from-purple-400 to-purple-500 border-purple-100",
                    },
                  ].map((btn) => (
                    <button
                      key={btn.name}
                      className={`group flex items-center space-x-3 p-4 bg-white/90 backdrop-blur-sm rounded-xl hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 border ${btn.color}`}
                    >
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${btn.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        {btn.icon}
                      </div>
                      <div className="text-left">
                        <span className="text-sm font-semibold text-gray-700 block">
                          {btn.name}
                        </span>
                        <span className="text-xs text-gray-500">{btn.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
