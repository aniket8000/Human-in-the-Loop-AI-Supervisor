import React, { useState } from 'react';
import PendingRequests from './pages/PendingRequests';
import History from './pages/History';
import LearnedAnswers from './pages/LearnedAnswers';

export default function App() {
  const [tab, setTab] = useState('pending');

  return (
    <div className="app">
      <header>
        <div>
          <h1>Frontdesk — Supervisor Panel</h1>
          <div className="muted">Simple admin to handle AI help requests and teach the AI.</div>
        </div>
        <div className="tabs">
          <button className={`tab-btn ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>Pending</button>
          <button className={`tab-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>History</button>
          <button className={`tab-btn ${tab === 'kb' ? 'active' : ''}`} onClick={() => setTab('kb')}>Learned Answers</button>
        </div>
      </header>

      <main className="grid">
        {tab === 'pending' && <PendingRequests />}
        {tab === 'history' && <History />}
        {tab === 'kb' && <LearnedAnswers />}
      </main>
    </div>
  );
}
