const express = require("express");
const app = express();
app.use(express.json());

let pendingUnban = null;

app.post("/unban", (req, res) => {
    const { userId } = req.body;
    pendingUnban = userId;
    console.log("Received unban request for:", userId);
    res.json({ success: true });
});

app.get("/pending-unban", (req, res) => {
    res.json({ userId: pendingUnban });
    pendingUnban = null;
});

app.listen(3000, () => {
    console.log("API is running on port 3000");
});
