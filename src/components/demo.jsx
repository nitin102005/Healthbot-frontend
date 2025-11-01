import React from 'react'
import { Link } from 'react-router-dom'

export default function Demo() {
  return (
    <div style={{ maxWidth: 420, width: '100%' }}>
      <div style={{
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: 24,
        boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
        background: '#fff'
      }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'darkgreen' }}>Login</h2>
        <p style={{ marginTop: 8, color: '#6b7280' }}>Choose how you want to continue</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
          <Link to="/advance/login/patient" style={{ textDecoration: 'none' }}>
            <div
              style={{
                textAlign: 'center',
                padding: '12px 16px',
                borderRadius: 8,
                border: '1px solid #e5e7eb',
                background: 'green',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Patient Login
            </div>
          </Link>

          <Link to="/advance/login/doctor" style={{ textDecoration: 'none' }}>
            <div
              style={{
                textAlign: 'center',
                padding: '12px 16px',
                borderRadius: 8,
                border: '1px solid #e5e7eb',
                background: '#f3f4f6',
                color: 'green',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Login as Doctor
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}


