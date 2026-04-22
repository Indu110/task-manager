const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];  // stores tasks

/* ADD TASK */
app.post("/tasks", (req, res) => {
    const task = {
        id: Date.now(),
        text: req.body.text
    };

    tasks.push(task);
    res.send(task);
});

/* GET ALL TASKS */
app.get("/tasks", (req, res) => {
    res.send(tasks);
});

/* DELETE TASK */
app.delete("/tasks/:id", (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.send("Deleted");
});

/* START SERVER */
app.listen(3000, () => {
    console.log("Server running on port 3000");
});