require('dotenv').config();
const express = require('express');
const app = express();  

//body parsing middleware
app.use(express.json());

let todos = [
  { id: 1, task: "Learn Express", completed: false },
  { id: 2, task: "Build API", completed: true }
];


app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find(todo => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  res.json(todo);
});

app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(todo => !todo.completed);

  res.json(activeTodos);
});

app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({
      message: "Task field is required"
    });
  }

  const newTodo = {
    id: todos.length + 1,
    task,
    completed: false
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});
 // PATCH UPDATE-PARTIAL
 app.patch('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});
// DELETE remove
app.delete('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const todoIndex = todos.findIndex(t => t.id === todoId);
    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    const deletedTodo = todos.splice(todoIndex, 1)[0];
    res.status(200).json(deletedTodo);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});