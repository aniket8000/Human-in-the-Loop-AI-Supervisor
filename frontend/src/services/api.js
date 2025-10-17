const API_BASE = import.meta.env.VITE_API_BASE || '';

async function request(path, opts = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(json?.error || `Request failed: ${res.status}`);
  return json;
}

export async function fetchPending() {
  const r = await request('/api/help-requests?status=pending');
  return r.data || [];
}

export async function fetchHistory() {
  const r = await request('/api/help-requests');
  return r.data || [];
}

export async function fetchRequest(id) {
  const r = await request(`/api/help-requests/${id}`);
  return r.data;
}

export async function resolveRequest(id, resolution_note, supervisor) {
  const r = await request(`/api/help-requests/${id}/resolve`, {
    method: 'POST',
    body: JSON.stringify({ resolution_note, supervisor })
  });
  return r.data;
}

export async function markUnresolved(id, note = 'marked_unresolved') {
  const r = await request(`/api/help-requests/${id}/unresolve`, {
    method: 'POST',
    body: JSON.stringify({ note })
  });
  return r.data;
}

export async function createRequest(payload) {
  const r = await request(`/api/help-requests`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return r.data;
}

export async function listKnowledge() {
  const r = await request('/api/knowledge').catch(async () => {
    // fallback to endpoint absence: try db route not present: implement simple wrapper
    // but backend implements knowledge list via services; if missing, return []
    return { data: [] };
  });
  return r.data || [];
}
