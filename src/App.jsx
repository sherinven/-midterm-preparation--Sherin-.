import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const [form, setForm] = useState({
    title: "",
    category: "",
    priority: "",
    deadline: "",
  });

  const [errors, setErrors] = useState({});

  // ================= LOCAL STORAGE =================
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ================= FORM HANDLING =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.title) newErrors.title = "Title is required";
    if (!form.category) newErrors.category = "Category must be selected";
    if (!form.priority) newErrors.priority = "Priority must be chosen";
    if (!form.deadline) newErrors.deadline = "Deadline is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newTask = {
      id: Date.now(),
      ...form,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setForm({
      title: "",
      category: "",
      priority: "",
      deadline: "",
    });

    setErrors({});
  };

  // ================= TASK ACTIONS =================
  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ================= FILTERING =================
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  // ================= STATISTICS =================
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="container">
     <header className="navbar">
  <div className="navbar-content">
    <p className="week-text">WEEK 1 — PREPARATION MIDTERM PROJECT</p>
    <h1 className="title">Task Management Dashboard</h1>
    <div className="difficulty-badge">
      Medium Difficulty • 2 Days
    </div>
  </div>
</header>
      <div className="grid">
        {/* LEFT SIDE - FORM */}
        <div className="left">
          <h3>Add New Task</h3>
          <form onSubmit={handleSubmit}>
            <label>Task Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
            />
            {errors.title && <p className="error">{errors.title}</p>}

            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select category...</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Health">Health</option>
            </select>
            {errors.category && <p className="error">{errors.category}</p>}

            <label>Priority</label>
            <div className="radio-group">
              {["Low", "Medium", "High"].map((level) => (
                <label key={level}>
                  <input
                    type="radio"
                    name="priority"
                    value={level}
                    checked={form.priority === level}
                    onChange={handleChange}
                  />
                  {level}
                </label>
              ))}
            </div>
            {errors.priority && <p className="error">{errors.priority}</p>}

            <label>Deadline</label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
            />
            {errors.deadline && <p className="error">{errors.deadline}</p>}

            <button className="add-btn">+ ADD TASK</button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <h3>Statistics</h3>
          <div className="stats">
            <div className="stat-card">
              <h4>{total}</h4>
              <p>Total</p>
            </div>
            <div className="stat-card">
              <h4>{completed}</h4>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <h4>{pending}</h4>
              <p>Pending</p>
            </div>
          </div>

          <h3>Filter Tasks</h3>
          <div className="filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={filter === "completed" ? "active" : ""}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
            <button
              className={filter === "pending" ? "active" : ""}
              onClick={() => setFilter("pending")}
            >
              Pending
            </button>
          </div>

          <h3>Task List</h3>
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.completed ? "done" : ""}`}
            >
              <h4>{task.title}</h4>

              <div className="badges">
                <span className="badge category">{task.category}</span>
                <span className={`badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
                <span className="badge deadline">{task.deadline}</span>
              </div>

              <div className="buttons">
                <button onClick={() => toggleComplete(task.id)}>
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;