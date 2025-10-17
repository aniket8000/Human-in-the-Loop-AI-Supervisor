import React, { useState } from 'react';
import * as api from '../services/api';

export default function AnswerModal({ request, onClose, onAnswered }) {
  const [text, setText] = useState('');
  const [supervisor, setSupervisor] = useState('supervisor@example.com');
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!text.trim()) {
      alert('Please enter an answer.');
      return;
    }
    setLoading(true);
    try {
      await api.resolveRequest(request.id, text.trim(), supervisor);
      alert('Answered — AI follow-up simulated and KB updated.');
      onAnswered && onAnswered();
    } catch (err) {
      alert('Failed to submit: ' + err.message);
    } finally {
      setLoading(false);
      onClose && onClose();
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
          <div>
            <strong>Answer Request</strong>
            <div className="muted">Question by {request.customerName || 'customer'}</div>
          </div>
          <div><button className="btn ghost small" onClick={onClose}>Close</button></div>
        </div>

        <div style={{marginBottom:8}}>
          <div style={{marginBottom:6, fontSize:13, color:'#374151'}}>Question</div>
          <div style={{padding:12, background:'#fbfdff', borderRadius:6, border:'1px solid #eef6fb'}}>{request.question}</div>
        </div>

        <div style={{marginTop:12}}>
          <div style={{marginBottom:6, fontSize:13, color:'#374151'}}>Answer (what AI should say)</div>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Type the answer the AI should send..." />
        </div>

        <div style={{display:'flex', gap:8, marginTop:10, alignItems:'center'}}>
          <input value={supervisor} onChange={e => setSupervisor(e.target.value)} style={{padding:8, borderRadius:6, border:'1px solid #e6eef6'}} />
          <div className="right">
            <button className="btn ghost small" onClick={onClose} disabled={loading} style={{marginRight:8}}>Cancel</button>
            <button className="btn small" onClick={submit} disabled={loading}>{loading ? 'Saving...' : 'Submit Answer'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
