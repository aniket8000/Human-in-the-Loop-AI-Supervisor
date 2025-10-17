import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import AnswerModal from '../components/AnswerModal';
import RequestRow from '../components/RequestRow';

export default function PendingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [q, setQ] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await api.fetchPending();
      setRequests(data);
    } catch (err) {
      alert('Failed to load pending: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleUnresolve(r) {
    if (!confirm('Mark this request unresolved (timed out)?')) return;
    try {
      await api.markUnresolved(r.id, 'manually_unresolved');
      await load();
    } catch (err) {
      alert('Failed: ' + err.message);
    }
  }

  function onAnswered() { setSelected(null); load(); }

  const filtered = requests.filter(x => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return (x.question || '').toLowerCase().includes(s) || (x.customerName || '').toLowerCase().includes(s);
  });

  return (
    <div className="card">
      <div className="topline">
        <div>
          <strong>Pending Help Requests</strong>
          <div className="muted">Requests that the AI escalated for supervisor help.</div>
        </div>
        <div className="right">
          <input className="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search question or customer..." />
          <button className="btn small" onClick={load} style={{marginLeft:8}}>Refresh</button>
        </div>
      </div>

      <div style={{overflow:'auto'}}>
        <table>
          <thead>
            <tr><th>Created</th><th>Customer</th><th>Question</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="muted">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={4} className="muted">No pending requests.</td></tr>
            ) : filtered.map(r => <RequestRow key={r.id} request={r} onAnswer={setSelected} onUnresolve={handleUnresolve} />)
}
          </tbody>
        </table>
      </div>

      {selected && <AnswerModal request={selected} onClose={() => setSelected(null)} onAnswered={onAnswered} />}
    </div>
  );
}
