import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: crypto.randomUUID(), title: "Один", done: false },
    { id: crypto.randomUUID(), title: "Два", done: false },
    { id: crypto.randomUUID(), title: "Три", done: false },
    { id: crypto.randomUUID(), title: "Четыре", done: false },
    { id: crypto.randomUUID(), title: "Пять", done: false },
  ]);

  const toggleCheckbox = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  return (
    <>
      <h2>Считаем до 5</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleCheckbox(task.id)}
            />
            {task.title}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
