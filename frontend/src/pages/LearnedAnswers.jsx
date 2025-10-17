import React, { useEffect, useState } from 'react';
import * as api from '../services/api';

export default function LearnedAnswers() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const list = await api.listKnowledge();
      setItems(list);
    } catch (err) {
      alert('Failed to load KB: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
        <div>
          <strong>Learned Answers (KB)</strong>
          <div className="muted">Answers the AI has learned from supervisors.</div>
        </div>
        <div>
          <button className="btn small" onClick={load}>Refresh</button>
        </div>
      </div>

      <table>
        <thead>
          <tr><th>Question</th><th>Answer</th><th>Usage</th></tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={3} className="muted">Loading...</td></tr>
          ) : items.length === 0 ? (
            <tr><td colSpan={3} className="muted">No learned answers yet.</td></tr>
          ) : items.map(k => (
            <tr key={k.id}>
              <td style={{width:'45%'}}>{k.question_text}</td>
              <td style={{width:'45%'}}>{k.answer_text}</td>
              <td style={{width:'10%'}}>{k.usage_count || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
