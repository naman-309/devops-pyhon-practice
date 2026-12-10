import React, { useState } from 'react';

export default function App() {
    const [logs, setLogs] = useState([]);
    const [status, setStatus] = useState(null);

    const sendRequest = async () => {
        try {
            // Relative path '/api/ping' goes straight to Nginx on Port 80
            const res = await fetch('/api/ping');
            const data = await res.json();

            setStatus({ code: res.status, ...data });
            setLogs((prev) => [
                {
                    time: new Date().toLocaleTimeString(),
                    code: res.status,
                    ...data,
                },
                ...prev.slice(0, 9),
            ]);
        } catch (err) {
            setStatus({ code: 502, message: 'Nginx Bad Gateway - Backend unreachable' });
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
            <h1>API Rate-Limiter Playground</h1>
            <p style={{ color: '#94a3b8' }}>
                Max <strong>5 requests / minute</strong> per IP via Nginx Reverse Proxy
            </p>

            <button
                onClick={sendRequest}
                style={{
                    padding: '12px 24px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    marginTop: '10px',
                }}
            >
                Send Request
            </button>

            {status && (
                <div
                    style={{
                        marginTop: '20px',
                        padding: '16px',
                        borderRadius: '8px',
                        backgroundColor: status.code === 200 ? '#064e3b' : '#7f1d1d',
                        border: `1px solid ${status.code === 200 ? '#10b981' : '#ef4444'}`,
                    }}
                >
                    <div><strong>HTTP {status.code}:</strong> {status.message}</div>
                    {status.ip && <div style={{ fontSize: '14px', marginTop: '6px' }}>Detected Client IP: <code>{status.ip}</code> | Remaining: <strong>{status.remaining}</strong> | Resets in: {status.resetInSeconds}s</div>}
                </div>
            )}

            <h3 style={{ marginTop: '30px' }}>Request Log (Latest 10)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {logs.map((log, idx) => (
                    <div
                        key={idx}
                        style={{
                            padding: '10px 14px',
                            backgroundColor: '#1e293b',
                            borderRadius: '6px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            borderLeft: `4px solid ${log.code === 200 ? '#10b981' : '#ef4444'}`,
                        }}
                    >
                        <span>[{log.time}] <strong>{log.code}</strong> - {log.message}</span>
                        <span style={{ color: '#94a3b8' }}>{log.ip}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}