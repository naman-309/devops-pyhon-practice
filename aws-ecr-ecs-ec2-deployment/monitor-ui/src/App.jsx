
import { useState } from "react";

function App() {
    const [logs, setLogs] = useState([]);

    const sendRequest = async () => {
        try {
            const response = await fetch("http://localhost:3000/api/ping");
            const data = await response.json();

            setLogs((previousLogs) => [
                {
                    status: response.status,
                    message: data.message,
                    time: new Date().toLocaleTimeString()
                },
                ...previousLogs
            ]);
        } catch (error) {
            setLogs((previousLogs) => [
                {
                    status: "ERROR",
                    message: error.message,
                    time: new Date().toLocaleTimeString()
                },
                ...previousLogs
            ]);
        }
    };

    return (
        <div style={{ padding: "30px", fontFamily: "Arial" }}>
            <h1>API Rate-Limiter Playground</h1>

            <p>Test your API rate limiter.</p>

            <button onClick={sendRequest}>
                Send Request
            </button>

            <h2>Request Logs</h2>

            {logs.map((log, index) => (
                <div key={index} style={{ marginBottom: "10px" }}>
                    <strong>{log.status}</strong> - {log.message}
                    <small> ({log.time})</small>
                </div>
            ))}
        </div>
    );
}

export default App;
