import { useState, useEffect, useRef } from "react";
import { Bot, User } from "lucide-react";

export default function Doctorbot() {
  const messagesEndRef = useRef(null);

  const questions = [
    {
      id: 1,
      question: "Welcome, Doctor! 👨‍⚕️ How can I assist you today?",
      options: ["View Patient Records 📋", "New Consultation 💊", "Medical Research 📚", "Schedule Management 📅"],
    },
    {
      id: 2,
      question: "What type of consultation would you like to start?",
      options: ["General Checkup", "Follow-up Visit", "Emergency Consultation", "Telemedicine"],
    },
  ];

  const consultationTypes = {
    "General Checkup": {
      message: "Great! For a general checkup, please prepare:\n• Patient's medical history\n• Current symptoms\n• Vital signs\n• Previous test results",
      nextStep: "Please enter patient details below 👇",
    },
    "Follow-up Visit": {
      message: "For a follow-up visit, we'll need:\n• Previous consultation notes\n• Treatment response\n• Any new symptoms\n• Medication compliance status",
      nextStep: "Please enter follow-up information below 👇",
    },
    "Emergency Consultation": {
      message: "Emergency consultation initiated! ⚠️\nPlease note:\n• Priority assessment required\n• Immediate vitals check\n• Patient stability status",
      nextStep: "Please enter emergency details below 👇",
    },
    "Telemedicine": {
      message: "Telemedicine consultation setup:\n• Video consultation link generated\n• Patient consent verified\n• Digital prescription enabled",
      nextStep: "Please enter telemedicine details below 👇",
    },
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [messages, setMessages] = useState([{ type: "bot", text: questions[0].question }]);
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedConsultation, setSelectedConsultation] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [patients, setPatients] = useState([]);
  const [isLoadingPatients, setIsLoadingPatients] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch patients for consultation (same as regular fetch but different flow)
  const fetchPatientsForConsultation = async (prevMessages = []) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/get_patients", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const patientsData = await response.json();
        setPatients(patientsData);
        setIsLoadingPatients(false);
        setMessages([
          ...prevMessages,
          {
            type: "bot",
            text: "Please select a patient for this consultation:",
          },
        ]);
        setCurrentQuestion("select_patient_for_consultation");
      } else {
        throw new Error("Failed to fetch patients");
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
      try {
        const altResponse = await fetch("http://127.0.0.1:8000/patients", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        
        if (altResponse.ok) {
          const patientsData = await altResponse.json();
          setPatients(patientsData);
          setIsLoadingPatients(false);
          setMessages([
            ...prevMessages,
            {
              type: "bot",
              text: "Please select a patient for this consultation:",
            },
          ]);
          setCurrentQuestion("select_patient_for_consultation");
        } else {
          throw new Error("Alternative endpoint also failed");
        }
      } catch (altError) {
        setIsLoadingPatients(false);
        setMessages([
          ...prevMessages,
          {
            type: "bot",
            text: "⚠️ Unable to fetch patient list. Please check your connection or try again later.",
          },
        ]);
        setCurrentQuestion(0);
      }
    }
  };

  // Fetch all patients from backend
  const fetchPatients = async (prevMessages = []) => {
    try {
      // First try to get all patients - assuming there's a /get_patients or /patients endpoint
      const response = await fetch("http://127.0.0.1:8000/get_patients", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const patientsData = await response.json();
        setPatients(patientsData);
        setIsLoadingPatients(false);
        setMessages([
          ...prevMessages,
          {
            type: "bot",
            text: "Patient records system accessed! ✅\n\nPlease select a patient to view their records:",
          },
        ]);
        setCurrentQuestion("select_patient");
      } else {
        throw new Error("Failed to fetch patients");
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
      // Fallback: try alternative endpoint or show error
      try {
        const altResponse = await fetch("http://127.0.0.1:8000/patients", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        
        if (altResponse.ok) {
          const patientsData = await altResponse.json();
          setPatients(patientsData);
          setIsLoadingPatients(false);
          setMessages([
            ...prevMessages,
            {
              type: "bot",
              text: "Patient records system accessed! ✅\n\nPlease select a patient to view their records:",
            },
          ]);
          setCurrentQuestion("select_patient");
        } else {
          throw new Error("Alternative endpoint also failed");
        }
      } catch (altError) {
        setIsLoadingPatients(false);
        setMessages([
          ...prevMessages,
          {
            type: "bot",
            text: "⚠️ Unable to fetch patient list. Please check your connection or try again later.",
          },
        ]);
        setCurrentQuestion(0);
      }
    }
  };

  // Fetch individual patient details
  const fetchPatientDetails = async (patientId, patientName, currentMessages = []) => {
    try {
      setIsLoadingPatients(true);
      const response = await fetch(`http://127.0.0.1:8000/get_patient/${patientId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const patientData = await response.json();
        setSelectedPatient(patientData);
        setIsLoadingPatients(false);
        
        // Format patient details for display
        const patientDetails = `
Patient ID: ${patientData.id || patientId}
Name: ${patientData.name || patientName}
Email: ${patientData.email || "N/A"}
${patientData.phone ? `Phone: ${patientData.phone}` : ""}
${patientData.date_of_birth ? `Date of Birth: ${patientData.date_of_birth}` : ""}
${patientData.address ? `Address: ${patientData.address}` : ""}
${patientData.medical_history ? `\nMedical History:\n${patientData.medical_history}` : ""}
        `.trim();

        setMessages([
          ...currentMessages,
          { type: "user", text: patientName },
          {
            type: "bot",
            text: `Patient Record Retrieved Successfully! ✅\n\n${patientDetails}`,
          },
        ]);
        setIsComplete(true);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Patient not found");
      }
    } catch (error) {
      setIsLoadingPatients(false);
      setMessages(prev => [
        ...prev,
        { type: "user", text: patientName },
        {
          type: "bot",
          text: `⚠️ Error: ${error.message}\nPlease try selecting another patient.`,
        },
      ]);
      setCurrentQuestion("select_patient");
    }
  };

  const handleOptionClick = (option) => {
    const newMessages = [...messages, { type: "user", text: option }];

    // Handle flow logic
    if (currentQuestion === 0) {
      // First question - selected main option
      setSelectedOption(option);
      
      if (option === "New Consultation 💊") {
        // First, need to select a patient for consultation
        setMessages(newMessages);
        setIsLoadingPatients(true);
        setCurrentQuestion("loading_patients");
        
        // Fetch all patients first
        fetchPatientsForConsultation(newMessages);
        return;
      } else if (option === "View Patient Records 📋") {
        setMessages(newMessages);
        setIsLoadingPatients(true);
        setCurrentQuestion("loading_patients");
        
        // Fetch all patients
        fetchPatients(newMessages);
        return;
      } else if (option === "Medical Research 📚") {
        setMessages([
          ...newMessages,
          {
            type: "bot",
            text: "Medical research assistant activated! 🔬\nI can help you with:\n• Latest medical literature\n• Drug information\n• Treatment protocols\n• Clinical guidelines",
          },
          {
            type: "bot",
            text: "Please enter your research query below 👇",
          },
        ]);
        setCurrentQuestion("input");
        setMessages(newMessages);
        return;
      } else if (option === "Schedule Management 📅") {
        setMessages([
          ...newMessages,
          {
            type: "bot",
            text: "Schedule Management System:\n\nToday's Appointments:\n• 10:00 AM - Patient Consultation\n• 2:00 PM - Follow-up Visit\n• 4:30 PM - General Checkup",
          },
          {
            type: "bot",
            text: "Please enter schedule modification details below 👇",
          },
        ]);
        setCurrentQuestion("input");
        setMessages(newMessages);
        return;
      }
    }

    if (currentQuestion === "select_patient_for_consultation") {
      // Patient selected for consultation - now ask for consultation type
      const selectedPatientData = patients.find(p => p.name === option || `${p.name} (ID: ${p.id})` === option);
      if (selectedPatientData) {
        setSelectedPatient(selectedPatientData);
        setMessages([
          ...newMessages,
          {
            type: "bot",
            text: `Patient selected: ${selectedPatientData.name} ✅\n\n${questions[1].question}`,
          },
        ]);
        setCurrentQuestion(1);
      }
      return;
    }

    if (currentQuestion === "select_patient") {
      // Patient selected from list
      const selectedPatientData = patients.find(p => p.name === option || `${p.name} (ID: ${p.id})` === option);
      if (selectedPatientData) {
        setMessages(newMessages);
        fetchPatientDetails(selectedPatientData.id, selectedPatientData.name, newMessages);
      }
      return;
    }

    if (currentQuestion === 1) {
      // Consultation type selected
      setSelectedConsultation(option);
      const consultation = consultationTypes[option];
      setMessages([
        ...newMessages,
        {
          type: "bot",
          text: consultation.message,
        },
        {
          type: "bot",
          text: consultation.nextStep,
        },
      ]);
      setCurrentQuestion("input");
      setMessages(newMessages);
      return;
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

  const handleUserInput = async () => {
    if (userInput.trim()) {
      const inputText = userInput.trim();
      let botResponse = "";
      let shouldStoreProblem = false;
      
      // Store problem in patient_records if it's a consultation (always store for consultations)
      if (selectedConsultation) {
        if (selectedPatient) {
          shouldStoreProblem = true;
        } else {
          // If no patient selected, show error
          botResponse = "⚠️ Please select a patient first before entering consultation details.";
          const newMessages = [
            ...messages,
            { type: "user", text: inputText },
            { type: "bot", text: botResponse },
          ];
          setMessages(newMessages);
          setUserInput("");
          return;
        }
      }

      // Send to FastAPI if it's a consultation with selected patient
      if (shouldStoreProblem) {
        try {
          const response = await fetch("http://127.0.0.1:8000/patient_record", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              patient_id: selectedPatient.id,
              problem: inputText,
            }),
          });

          if (response.ok) {
            const data = await response.json();
            botResponse = `Consultation details recorded! ✅\n${selectedConsultation} consultation has been logged in the system.\nPatient record saved successfully! Patient notification sent.`;
          } else {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to save patient record");
          }
        } catch (error) {
          console.error("Error saving patient record:", error);
          botResponse = `Consultation details noted, but failed to save to database. ⚠️\nError: ${error.message}`;
        }
      } else if (selectedOption === "View Patient Records 📋") {
        botResponse = "Patient record retrieved successfully! ✅\nAll medical history and records are now available in your dashboard.";
      } else if (selectedOption === "Medical Research 📚") {
        botResponse = "Research query processed! 📖\nRelevant medical literature and information has been compiled for your review.";
      } else if (selectedOption === "Schedule Management 📅") {
        botResponse = "Schedule updated successfully! 📅\nYour appointment calendar has been modified as requested.";
      } else if (selectedConsultation) {
        botResponse = `Consultation details recorded! ✅\n${selectedConsultation} consultation has been logged in the system. Patient notification sent.`;
      } else {
        botResponse = "Information received! ✅\nYour request has been processed successfully.";
      }

      const newMessages = [
        ...messages,
        { type: "user", text: inputText },
        { type: "bot", text: botResponse },
      ];
      setMessages(newMessages);
      setUserInput("");
      setIsComplete(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setMessages([{ type: "bot", text: questions[0].question }]);
    setSelectedOption("");
    setSelectedConsultation("");
    setIsComplete(false);
    setUserInput("");
    setPatients([]);
    setSelectedPatient(null);
    setIsLoadingPatients(false);
  };

  const renderOptions = () => {
    if (currentQuestion === "loading_patients") {
      return (
        <div className="flex items-center justify-center p-4">
          <div className="text-gray-600">Loading patient records...</div>
        </div>
      );
    }

    if (currentQuestion === "select_patient" || currentQuestion === "select_patient_for_consultation") {
      if (patients.length === 0) {
        return (
          <div className="text-gray-600 text-center p-4">
            No patients found. Please try again later.
          </div>
        );
      }
      return patients.map((patient, idx) => (
        <button
          key={idx}
          onClick={() => handleOptionClick(`${patient.name} (ID: ${patient.id})`)}
          className="px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
        >
          {patient.name} (ID: {patient.id})
        </button>
      ));
    }

    if (currentQuestion === "input") {
      let placeholder = "Enter details...";
      if (selectedOption === "View Patient Records 📋") {
        placeholder = "Enter Patient ID...";
      } else if (selectedOption === "Medical Research 📚") {
        placeholder = "Enter research query...";
      } else if (selectedOption === "Schedule Management 📅") {
        placeholder = "Enter schedule details...";
      } else if (selectedConsultation) {
        placeholder = "Enter consultation details...";
      }

      return (
        <div className="flex w-fit gap-3">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder={placeholder}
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
            <h1 className="text-2xl font-bold">Doctor Portal</h1>
            <p className="text-sm">
              {isComplete ? "Session Complete" : "Manage your practice efficiently"}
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

