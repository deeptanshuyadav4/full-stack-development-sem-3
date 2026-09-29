import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const userdata = [
    {
        id: 1,
        name: "cm",
        email: "c.m@abes.ac.in",
        password: "123456"
    }
];

// never send password back to the frontend
const hidePassword = ({ password, ...rest }) => rest;

// ---------- READ ----------
app.get("/msg", (req, res) => {
    res.status(200).json({ message: "welcome user" });
});

app.get("/data", (req, res) => {
    res.status(200).json(userdata.map(hidePassword));
});

app.get("/data/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const user = userdata.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(hidePassword(user));
});

// ---------- CREATE (signup) ----------
app.post("/create", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "name, email and password are required" });
    }

    if (userdata.some(u => u.email === email)) {
        return res.status(409).json({ error: "Email already registered" });
    }

    const newUser = {
        id: userdata.length ? userdata[userdata.length - 1].id + 1 : 1,
        name,
        email,
        password
    };

    userdata.push(newUser);
    res.status(201).json(hidePassword(newUser));
});

// ---------- UPDATE ----------
app.put("/update/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = userdata.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "name and email are required" });
    }

    // keep old password, only change name and email
    userdata[index] = { ...userdata[index], name, email };
    res.status(200).json({ message: "user updated", user: hidePassword(userdata[index]) });
});

// ---------- DELETE ----------
app.delete("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = userdata.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    const removed = userdata.splice(index, 1)[0];
    res.status(200).json({ message: "User deleted", user: hidePassword(removed) });
});

// ---------- 404 catch-all (must be LAST) ----------
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(4000, () => {
    console.log("server is running on port 4000");
});