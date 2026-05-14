import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ComingSoon() {
  const nav = useNavigate();
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <div style={{ fontSize: 48, fontWeight: 800 }}>🚧 Coming Soon</div>
      <div style={{ marginTop: 12, color: '#6b7280' }}>This module is not available yet. We're working on it.</div>
      <div style={{ marginTop: 20 }}>
        <button className="btn" onClick={() => nav(-1)}>Go Back</button>
      </div>
    </div>
  );
}
