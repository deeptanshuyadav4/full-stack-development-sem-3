import { useState } from "react";

function App() {
    // what the user picks / types
    const [method, setMethod] = useState("GET");
    const [url, setUrl] = useState("http://localhost:5000/api/test");
    const [body, setBody] = useState('{\n  "name": "Deeptanshu",\n  "section": "CSE-16"\n}');

    // what comes back from the server
    const [status, setStatus] = useState(null);
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    async function sendRequest() {
        setLoading(true);
        setStatus(null);
        setResponse("");

        try {
            const options = { method, headers: { "Content-Type": "application/json" } };

            // only POST sends a body; JSON.parse checks the text is valid JSON
            if (method === "POST") {
                options.body = JSON.stringify(JSON.parse(body));
            }

            const res = await fetch(url, options);
            const data = await res.json();

            setStatus(res.status);
            setResponse(JSON.stringify(data, null, 2));
        } catch (err) {
            // bad JSON in the box, or server not running
            setStatus("Error");
            setResponse(err.message);
        }

        setLoading(false);
    }

    const ok = typeof status === "number" && status < 400;

    return (
        <div className="page">
            <h1>API Tester</h1>
            <p className="sub">Assignment 4 - send GET and POST requests and see the response</p>

            <div className="row">
                <select value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                </select>
                <input value={url} onChange={(e) => setUrl(e.target.value)} />
                <button onClick={sendRequest} disabled={loading}>
                    {loading ? "Sending..." : "Send"}
                </button>
            </div>

            {method === "POST" && (
                <>
                    <label>Request body (JSON)</label>
                    <textarea rows="6" value={body} onChange={(e) => setBody(e.target.value)} />
                </>
            )}

            <label>Response</label>
            {status !== null && (
                <div className={ok ? "status ok" : "status bad"}>Status: {status}</div>
            )}
            <pre>{response || "Click Send to see the response here"}</pre>
        </div>
    );
}

export default App;
