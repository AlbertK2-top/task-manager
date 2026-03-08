import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    if (!title) return;

    if (editing) {
      await updateTask(editing, { title, description });
      setEditing(null);
    } else {
      await createTask({ title, description });
    }

    setTitle("");
    setDescription("");
    load();
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={submit}>{editing ? "Update" : "Create"} Task</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <span
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
            >
              {t.title}
            </span>

            <button onClick={() => toggleTask(t.id).then(load)}>Toggle</button>

            <button
              onClick={() => {
                setEditing(t.id);
                setTitle(t.title);
                setDescription(t.description);
              }}
            >
              Edit
            </button>

            <button onClick={() => deleteTask(t.id).then(load)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
