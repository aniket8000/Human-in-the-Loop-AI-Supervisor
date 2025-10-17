import React from 'react';

export default function RequestRow({ request, onAnswer, onUnresolve }) {
  return (
    <tr>
      <td style={{ width: '18%' }}>
        {new Date(request.createdAt).toLocaleString()}
      </td>
      <td style={{ width: '18%' }}>
        {request.customerName || <span className="muted">anonymous</span>}
      </td>
      <td>{request.question}</td>
      <td style={{ width: '18%' }}>
        <div className="flex">
          <button className="btn small" onClick={() => onAnswer(request)}>
            Answer
          </button>
          <button className="btn ghost small" onClick={() => onUnresolve(request)}>
            Unresolve
          </button>
        </div>
      </td>
    </tr>
  );
}
