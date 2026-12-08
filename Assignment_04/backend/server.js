import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// cors() lets the React page (port 5173) call this server (port 5000)
app.use(cors());
// express.json() reads JSON from the request body into req.body
app.use(express.json());

// GET: just send a message back
app.get("/api/test", (req, res) => {
    res.status(200).json({
        message: "GET request received successfully",
        time: new Date().toLocaleString()
    });
});

// POST: send back whatever the client sent us
app.post("/api/test", (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Request body is empty" });
    }
    res.status(201).json({
        message: "POST request received successfully",
        receivedData: req.body
    });
});

// any other route
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
