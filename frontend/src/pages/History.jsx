import React, { useEffect, useState } from 'react';
import * as api from '../services/api';

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const all = await api.fetchHistory();
      // show most recent first
      setItems(all);
    } catch (err) {
      alert('Failed to load history: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="card">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
        <div>
          <strong>Requests History</strong>
          <div className="muted">Resolved and unresolved requests.</div>
        </div>
        <div>
          <button className="btn small" onClick={load}>Refresh</button>
        </div>
      </div>

      <table>
        <thead>
          <tr><th>Created</th><th>Customer</th><th>Question</th><th>Status</th><th>Resolution</th></tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={5} className="muted">Loading...</td></tr>
          ) : items.length === 0 ? (
            <tr><td colSpan={5} className="muted">No requests yet.</td></tr>
          ) : items.map(it => (
            <tr key={it.id}>
              <td>{new Date(it.createdAt).toLocaleString()}</td>
              <td>{it.customerName || <span className="muted">anonymous</span>}</td>
              <td>{it.question}</td>
              <td><span className="pill">{it.status}</span></td>
              <td>{it.resolutionNote || <span className="muted">—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
