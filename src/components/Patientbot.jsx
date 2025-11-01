import { useState, useEffect, useRef } from "react";
import { Bot, User } from "lucide-react";

export default function Patientbot() {
  const messagesEndRef = useRef(null);

  const questions = [
    {
      id: 1,
      question: "Hi! I'm your AI Health Assistant 👋 How are you feeling today?",
      options: ["Good 😊", "Not so well 😔", "Feeling sick 🤒", "Just checking in 👀"],
    },
    {
      id: 2,
      question: "Can you tell me which city you are in?",
      options: ["Jaipur", "Jodhpur"],
    },
  ];

  const areas = {
    Jaipur: ["Malviya Nagar", "Vaishali Nagar", "Tonk Road", "Mansarovar"],
    Jodhpur: ["Ratanada", "Sardarpura", "Shastri Nagar", "Chopasni"],
  };

  const doctors = {
    Jaipur: {
      "Malviya Nagar": { name: "Dr. Neha Sharma", clinic: "CareWell Clinic, Malviya Nagar" },
      "Vaishali Nagar": { name: "Dr. Rajat Singh", clinic: "HealthPlus Clinic, Vaishali Nagar" },
      "Tonk Road": { name: "Dr. Pooja Mehta", clinic: "Wellness Centre, Tonk Road" },
      "Mansarovar": { name: "Dr. Rohan Patel", clinic: "CityCare Clinic, Mansarovar" },
    },
    Jodhpur: {
      Ratanada: { name: "Dr. Kavita Joshi", clinic: "LifeLine Clinic, Ratanada" },
      Sardarpura: { name: "Dr. Nilesh Gupta", clinic: "Medicare Clinic, Sardarpura" },
      "Shastri Nagar": { name: "Dr. Priya Verma", clinic: "HealthyLife Clinic, Shastri Nagar" },
      Chopasni: { name: "Dr. Anil Kumar", clinic: "Hope Hospital, Chopasni" },
    },
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [messages, setMessages] = useState([{ type: "bot", text: questions[0].question }]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [userInput, setUserInput] = useState("");

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionClick = (option) => {
    const newMessages = [...messages, { type: "user", text: option }];

    // Handle flow logic
    if (currentQuestion === 1) {
      // City selected
      setSelectedCity(option);
      setMessages([
        ...newMessages,
        { type: "bot", text: `Great! Please select your area in ${option}:` },
      ]);
      return setCurrentQuestion("area");
    }

    if (currentQuestion === "area") {
      // Area selected
      setSelectedArea(option);
      const doctor = doctors[selectedCity][option];
      setMessages([
        ...newMessages,
        {
          type: "bot",
          text: `Available doctor: ${doctor.name} 🩺\nClinic: ${doctor.clinic}`,
        },
        {
          type: "bot",
          text: "Please describe your symptoms or problem below 👇",
        },
      ]);
      return setCurrentQuestion("input");
    }

    if (currentQuestion < questions.length - 1) {
      const nextQuestion = currentQuestion + 1;
      setTimeout(() => {
        setMessages([...newMessages, { type: "bot", text: questions[nextQuestion].question }]);
        setCurrentQuestion(nextQuestion);
      }, 500);
    } else {
      setIsComplete(true);
    }

    setMessages(newMessages);
  };

  const handleUserInput = () => {
    if (userInput.trim()) {
      const newMessages = [
        ...messages,
        { type: "user", text: userInput },
        { type: "bot", text: "Thanks for sharing! Our doctor will contact you shortly. 💬" },
      ];
      setMessages(newMessages);
      setUserInput("");
      setIsComplete(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setMessages([{ type: "bot", text: questions[0].question }]);
    setSelectedCity("");
    setSelectedArea("");
    setIsComplete(false);
    setUserInput("");
  };

  const renderOptions = () => {
    if (currentQuestion === "area") {
      return areas[selectedCity].map((area, idx) => (
        <button
          key={idx}
          onClick={() => handleOptionClick(area)}
          className="px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
        >
          {area}
        </button>
      ));
    }

    if (currentQuestion === "input") {
      return (
        <div className="flex w-fit gap-3">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Describe your problem..."
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            onClick={handleUserInput}
            className="px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Submit
          </button>
        </div>
      );
    }

    return questions[currentQuestion]?.options.map((option, idx) => (
      <button
        key={idx}
        onClick={() => handleOptionClick(option)}
        className="px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
      >
        {option}
      </button>
    ));
  };

  return (
    <div className="min-h-screen p-4 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-black p-6 text-white flex items-center gap-3">
          <Bot className="w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold">Doctor Assistant</h1>
            <p className="text-sm">
              {isComplete ? "Session Complete" : "Let's find the right doctor for you"}
            </p>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                msg.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.type === "bot" && (
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div
                className={`max-w-xs px-4 py-3 rounded-2xl shadow-md ${
                  msg.type === "bot"
                    ? "bg-white text-gray-800"
                    : "bg-gray-900 text-white"
                }`}
              >
                <p className="text-sm whitespace-pre-line">{msg.text}</p>
              </div>
              {msg.type === "user" && (
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Options */}
        <div className="p-6 bg-white border-t border-gray-200">
          {!isComplete ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{renderOptions()}</div>
          ) : (
            <button
              onClick={handleReset}
              className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all"
            >
              Start Over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
