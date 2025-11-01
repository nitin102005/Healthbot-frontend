import { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
// import './App.css'
import Demo from './Demo'
import Patientbot from './Patientbot'
import Doctorbot from './Doctorbot'

function App() {
  const navigate = useNavigate()

  function LoginForm({ role, onBack, onSuccess }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    async function handleSubmit(e) {
      e.preventDefault()
      setError('');
    
      if (!email || !password || (role === 'patient' && !name)) {
        setError('Please fill in all fields.');
        return;
      }
    
      try {
        const url =
          role === 'patient'
            ? 'http://127.0.0.1:8000/register_patient'
            : 'http://127.0.0.1:8000/login_doctor';
    
        const payload =
          role === 'patient'
            ? { name, email, password }
            : { email, password };
    
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
    
        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.detail || 'Login failed');
        }
    
        const data = await response.json();
        console.log('✅ Response:', data);
    
        // If success, redirect accordingly
        onSuccess();
      } catch (err) {
        console.error('❌ Error:', err);
        setError(err.message);
      }
    }
    

    return (
      <div style={{ maxWidth: 460, width: '100%' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>{role === 'doctor' ? 'Doctor Login' : 'Patient Login'}</h2>
          <button onClick={onBack} style={{ border: '1px solid green', padding: '6px 10px', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>Back</button>
        </header>
        <form onSubmit={handleSubmit} style={{ border: '1px solid green', borderRadius: 12, padding: 16, background: '#fff', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 , color: 'darkgreen' }}>Full Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" style={{ width: '100%', padding: '10px 12px', border: '1px solid darkgreen', borderRadius: 8 }} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6, color: 'darkgreen'  }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" style={{ width: '100%', padding: '10px 12px', border: '1px solid darkgreen', borderRadius: 8 }} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6, color: 'darkgreen'  }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '10px 12px', border: '1px solid darkgreen', borderRadius: 8 }} />
          </div>
          {error && <div style={{ color: '#b91c1c', fontSize: 14 }}>{error}</div>}
          <button type="submit" style={{ padding: '12px 16px', borderRadius: 8, border: '1px solid #111827', background: 'green', color: 'white', fontWeight: 700, cursor: 'pointer' }}>Continue</button>
        </form>
      </div>
    )
  }

  function PatientChat() {
    const [messages, setMessages] = useState([
      { from: 'bot', text: 'Hi! How can I help you today?' }
    ])
    const options = [
      { key: 'appointments', label: 'Book Appointment' },
      { key: 'prescription', label: 'Prescription Refill' },
      { key: 'report', label: 'Upload Report' }
    ]

    function handleOption(optionKey) {
      const cannedReplies = {
        appointments: 'To book an appointment, please share preferred date and time.',
        prescription: 'Refill request noted. Provide medicine name and dosage.',
        report: 'You can upload your medical report. Supported: PDF, JPG, PNG.'
      }
      setMessages(prev => [
        ...prev,
        { from: 'user', text: options.find(o => o.key === optionKey)?.label || 'Option' },
        { from: 'bot', text: cannedReplies[optionKey] || 'Noted.' }
      ])
    }

    return (
      <div style={{ maxWidth: 720, width: '100%' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Patient Chat</h2>
          <Link to="/advance" style={{ textDecoration: 'none' }}>
            <div style={{ border: '1px solid #e5e7eb', padding: '6px 10px', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>Back</div>
          </Link>
        </header>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: 16 }}>
          <div style={{
            height: 360,
            overflowY: 'auto',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 16,
            background: '#fff'
          }}>
            {messages.map((m, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
                <div style={{
                  background: m.from === 'user' ? '#111827' : '#f3f4f6',
                  color: m.from === 'user' ? '#fff' : '#111827',
                  padding: '8px 12px',
                  borderRadius: 12,
                  maxWidth: '80%'
                }}>{m.text}</div>
              </div>
            ))}
          </div>
          <aside>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12, background: '#fff' }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>Quick Options</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {options.map(o => (
                  <button key={o.key} onClick={() => handleOption(o.key)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', cursor: 'pointer' }}>{o.label}</button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  function DoctorDashboard() {
    const dummyPatients = [
      { id: 'P-1001', name: 'Anita Sharma', lastVisit: '2025-09-10' },
      { id: 'P-1002', name: 'Rahul Verma', lastVisit: '2025-10-01' },
      { id: 'P-1003', name: 'Suman Das', lastVisit: '2025-10-15' }
    ]
    return (
      <div style={{ maxWidth: 800, width: '100%' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Doctor Dashboard</h2>
          <Link to="/advance" style={{ textDecoration: 'none' }}>
            <div style={{ border: '1px solid #e5e7eb', padding: '6px 10px', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>Back</div>
          </Link>
        </header>
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 160px', padding: '10px 12px', fontWeight: 700, background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            <div>Patient ID</div>
            <div>Name</div>
            <div>Last Visit</div>
          </div>
          {dummyPatients.map(p => (
            <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 160px', padding: '10px 12px', borderBottom: '1px solid #f3f4f6' }}>
              <div>{p.id}</div>
              <div>{p.name}</div>
              <div>{p.lastVisit}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
     <div className="min-h-screen  flex items-center justify-center p-4" style={{ background: '#f3f4f6' }}>
      <Routes>
        <Route path="/" element={<Demo />} />
        <Route
          path="login/patient"
          element={
            <LoginForm
              role="patient"
              onBack={() => navigate('/advance')}
              onSuccess={() => navigate('/advance/patient')}
            />
          }
        />
        <Route
          path="login/doctor"
          element={
            <LoginForm
              role="doctor"
              onBack={() => navigate('/advance')}
              onSuccess={() => navigate('/advance/doctor')}
            />
          }
        />
        <Route path="patient" element={<Patientbot />} />
        <Route path="doctor" element={<Doctorbot />} />
      </Routes>
    </div>
      
    </>
  )
}

export default App
