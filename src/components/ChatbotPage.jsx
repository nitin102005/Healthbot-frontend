import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
// import logo2 from './logo2.png'
// import logo22 from './logo22.png'
import gemini from './gemini.png'
import { LuImagePlus } from "react-icons/lu";
import { MdKeyboardVoice } from "react-icons/md";
import { IoMdSend } from "react-icons/io";
import { generateGeminiResponse, testGeminiAPI } from './gemini';
import { Heart, Brain, Apple, Search, Home } from "lucide-react";

const ChatbotPage = ({ onGoHome }) => {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recentPrompt, setRecentPrompt] = useState("")
  const [prevPrompts, setprevPrompts] = useState(() => {
    // Load chat history from localStorage on mount
    const saved = localStorage.getItem('chatbot_history');
    return saved ? JSON.parse(saved) : [];
  })
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState("")
  const [responseCache, setResponseCache] = useState(() => {
    // Load response cache from localStorage on mount
    const saved = localStorage.getItem('chatbot_cache');
    return saved ? JSON.parse(saved) : {};
  });

  // Format API Response
  const formatApiResponse = (text) => {
    let formatted = text;
    formatted = formatted.replace(
      /^##\s(.+)/gm,
      "<h2 class='text-2xl font-extrabold mt-5 mb-3 text-green-800'>$1</h2>"
    );
    formatted = formatted.replace(/\*\*(.+?)\*\*/g, "<strong class='text-green-700'>$1</strong>");
    formatted = formatted.replace(/^\*\s(.+)/gm, "<li class='ml-6 list-disc text-gray-700'>$1</li>");
    formatted = formatted.replace(/(<li[\s\S]*?<\/li>)/gm, "<ul class='mb-3'>$1</ul>");
    formatted = formatted.replace(
      /```([\s\S]*?)```/gm,
      "<pre class='bg-green-50 text-green-800 p-3 rounded-md overflow-x-auto mb-4 border border-green-200'><code>$1</code></pre>"
    );
    formatted = formatted.replace(
      /^(?!<h2|<ul|<pre|<li|<\/ul|<\/pre)(.+)$/gm,
      "<p class='mb-2 leading-relaxed text-gray-700'>$1</p>"
    );
    return formatted;
  };

  // Handle send
  const handleSendMessage = async () => {
    const prompt = inputText.trim();
    if (!prompt) return;

    setIsLoading(true);
    setInputText('');
    setShowResult(true);
    setRecentPrompt(prompt);
    
    // Update prevPrompts and save to localStorage
    const updatedPrompts = [prompt, ...prevPrompts.filter(p => p !== prompt)]; // Remove duplicate and add to top
    setprevPrompts(updatedPrompts);
    localStorage.setItem('chatbot_history', JSON.stringify(updatedPrompts));

    try {
      const response = await generateGeminiResponse(prompt);
      if (response) {
        const formatted = formatApiResponse(response);
        setResultData(formatted);
        const updatedCache = { ...responseCache, [prompt]: formatted };
        setResponseCache(updatedCache);
        localStorage.setItem('chatbot_cache', JSON.stringify(updatedCache));
      } else {
        setResultData('');
      }
    } catch (error) {
      console.error('Error getting response:', error);
      setResultData('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputText(suggestion);
    handleSendMessage();
  };

  const handleSelectPrompt = async (prompt) => {
    const cached = responseCache[prompt];
    setRecentPrompt(prompt);
    if (cached) {
      setResultData(cached);
      setShowResult(true);
      setIsLoading(false);
    } else {
      // If no cache, fetch the response automatically
      setIsLoading(true);
      setInputText('');
      setShowResult(true);
      
      try {
        const response = await generateGeminiResponse(prompt);
        if (response) {
          const formatted = formatApiResponse(response);
          setResultData(formatted);
          const updatedCache = { ...responseCache, [prompt]: formatted };
          setResponseCache(updatedCache);
          localStorage.setItem('chatbot_cache', JSON.stringify(updatedCache));
        } else {
          setResultData('');
        }
      } catch (error) {
        console.error('Error getting response:', error);
        setResultData('');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleNewChat = () => {
    setInputText('');
    setIsLoading(false);
    setRecentPrompt('');
    setShowResult(false);
    setResultData('');
    // Don't clear history, just start a new chat session
  };

  // Test API on component mount
  useEffect(() => {
    testGeminiAPI();
  }, []);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex">
      
      {/* Sidebar fixed left */}
      <div className="w-fit h-full bg-white/90 backdrop-blur-lg shadow-xl border-r border-green-100">
        <div className="h-full w-fit flex ml-5 gap-2">
        <Sidebar 
          prevPrompts={prevPrompts}
          onNewChat={handleNewChat}
          onSelectPrompt={handleSelectPrompt}
          activePrompt={recentPrompt}
        />
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col px-8 py-6">
        
        {/* Top Navbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* <img src={logo2} alt="logo" className="h-10" /> */}
            <h1 className="text-3xl font-bold text-green-700">CareMate AI</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleNewChat}
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-all"
            >
              + New Chat
            </button>
            <button
              onClick={onGoHome}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>
          </div>
        </div>

        {/* Homepage view */}
        {!showResult ? (
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-green-700 mb-6">
              Hello, User 👋
            </h1>
            <p className="text-gray-700 text-lg mb-10">
              How can I help you with your health today?
            </p>

            {/* Suggestion Cards */}
            <div className="flex flex-wrap justify-center gap-6">
              <div
                className="w-52 cursor-pointer p-5 bg-blue-50 rounded-xl shadow hover:shadow-md border border-blue-200 transition-all"
                onClick={() => handleSuggestionClick('What are the symptoms of common cold and how to treat it?')}
              >
                <p className="font-semibold text-sm">Cold symptoms & treatment?</p>
                <div className="mt-6">
                  <Brain className="w-6 h-6 text-blue-600 mx-auto" />
                </div>
              </div>

              <div
                className="w-52 cursor-pointer p-5 bg-red-50 rounded-xl shadow hover:shadow-md border border-red-200 transition-all"
                onClick={() => handleSuggestionClick('Give me tips for managing headaches naturally')}
              >
                <p className="font-semibold text-sm">Headache relief tips</p>
                <div className="mt-6">
                  <Heart className="w-6 h-6 text-red-600 mx-auto" />
                </div>
              </div>

              <div
                className="w-52 cursor-pointer p-5 bg-green-50 rounded-xl shadow hover:shadow-md border border-green-200 transition-all"
                onClick={() => handleSuggestionClick('What should I eat for a healthy balanced diet?')}
              >
                <p className="font-semibold text-sm">Balanced diet guide</p>
                <div className="mt-6">
                  <Apple className="w-6 h-6 text-green-600 mx-auto" />
                </div>
              </div>

              <div
                className="w-52 cursor-pointer p-5 bg-purple-50 rounded-xl shadow hover:shadow-md border border-purple-200 transition-all"
                onClick={() => handleSuggestionClick('How can I find a good doctor in my area?')}
              >
                <p className="font-semibold text-sm">Find doctors near me</p>
                <div className="mt-6">
                  <Search className="w-6 h-6 text-purple-600 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Chat interface */
          <div className="flex-1 flex flex-col items-center">
            <div className="p-2 max-h-[68vh] mt-6 overflow-y-scroll scrollbar w-full sm:w-[80%]">
              <div className="mb-3 flex w-fit items-center gap-2">
                {/* <img src={logo22} alt="" className="h-10" /> */}
                <p className="bg-green-50 border border-green-200 p-3 rounded-xl shadow text-gray-800">
                  {recentPrompt}
                </p>
              </div>

              {isLoading ? (
                <div className="flex flex-col gap-2 ml-5">
                  {[...Array(10)].map((_, i) => (
                    <hr key={i} className="border-green-300" />
                  ))}
                </div>
              ) : (
                <div className="flex gap-3 ml-3.5">
                  {/* <img src={gemini} alt="" className="h-9" /> */}
                  <div
                    className="bg-white/90 backdrop-blur-lg rounded-xl border border-green-200 p-4 shadow-lg w-full sm:w-[70%]"
                    dangerouslySetInnerHTML={{ __html: resultData }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Input box */}
        <div className="flex bg-white/90 backdrop-blur-sm border border-green-200 text-gray-800 w-[90%] sm:w-[800px] p-3 justify-between rounded-xl mx-auto mb-6 shadow-lg">
          <input
            type="text"
            placeholder="Ask me anything about your health..."
            className="flex-1 border-none outline-none bg-transparent text-gray-800 placeholder-gray-500"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
          <div className="flex gap-2 items-center">
            <div className="hidden sm:block p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
              <LuImagePlus size={22} />
            </div>
            <div className="hidden sm:block p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
              <MdKeyboardVoice size={22} />
            </div>
            <div
              className={`cursor-pointer p-2 bg-green-600 text-white rounded-lg hover:shadow-lg transition-all ${isLoading ? 'opacity-50' : 'hover:scale-105'}`}
              onClick={handleSendMessage}
            >
              <IoMdSend size={22} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatbotPage
