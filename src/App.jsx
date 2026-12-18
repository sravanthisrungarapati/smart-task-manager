import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Get tasks from MongoDB
  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch((error) => console.error(error));
  }, []);

  // Add or Edit task
  const addTask = async () => {
    if (!task.trim()) {
      alert("Please enter a task");
      return;
    }

    try {
      const isEditing = editId !== null;
      console.log("Updating task:", editId, task);
      const res = await fetch(
        isEditing ? `${API}/${editId}` : API,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isEditing
              ? {
                  title: task.trim(),
                  completed: tasks.find((item) => item._id === editId)?.completed,
                }
              : { title: task.trim() }
          ),
        }
      );

      if (!res.ok) throw new Error("Task could not be saved");

      const savedTask = await res.json();

      if (isEditing) {
        setTasks((prev) =>
          prev.map((item) =>
            item._id === editId ? savedTask : item
          )
        );
        setEditId(null);
      } else {
        setTasks((prev) => [...prev, savedTask]);
      }

      setTask("");
    } catch (error) {
      alert(error.message);
    }
  };

  // Start editing
  const editTask = (item) => {
    setTask(item.title);
    setEditId(item._id);
  };

  // Cancel editing
  const cancelEdit = () => {
    setTask("");
    setEditId(null);
  };

  // Update completed status
  const toggleTask = async (id, completed) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: !completed,
          title: tasks.find((item) => item._id === id)?.title,
        }),
      });

      if (!res.ok) throw new Error("Task update failed");

      const updatedTask = await res.json();

      setTasks((prev) =>
        prev.map((item) =>
          item._id === id ? updatedTask : item
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Task delete failed");

      setTasks((prev) => prev.filter((item) => item._id !== id));

      if (editId === id) cancelEdit();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Smart Task Manager</h1>
        <p>Organize your day. Achieve your goals.</p>
      </header>

      <main className="container">
        <h2>My Tasks</h2>
        <div className="filters">
  <button onClick={() => setFilter("all")}>All</button>
  <button onClick={() => setFilter("completed")}>Completed</button>
  <button onClick={() => setFilter("pending")}>Pending</button>
</div>
        <input
  type="text"
  placeholder="Search tasks..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />

          <button onClick={addTask}>
            {editId ? "Update Task" : "+ Add Task"}
          </button>

          {editId && (
            <button onClick={cancelEdit}>Cancel</button>
          )}
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            tasks
  .filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )
  .filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  })
  .map((item) => (
            
              <div className="task-item" key={item._id}>
                <span
                  onClick={() => toggleTask(item._id, item.completed)}
                  className={item.completed ? "completed" : ""}
                >
                  {item.completed ? "✅" : "⭕"} {item.title}
                </span>

                <button onClick={() => editTask(item)}>
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(item._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <p className="summary">
          Total Tasks: {tasks.length} | Completed:{" "}
          {tasks.filter((item) => item.completed).length}
        </p>
      </main>
    </div>
  );
}

export default App;