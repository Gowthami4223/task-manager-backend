const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage (temporary)
let tasks = [];

// GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// POST - Add a new task
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT - Mark task as completed
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.completed = true;
    res.json(task);
});

// DELETE - Remove task
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);

    tasks = tasks.filter(task => task.id !== id);

    res.json({ message: "Task deleted successfully" });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});