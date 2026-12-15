import { useState, useEffect } from "react";
import "./App.css";

import TaskInput from "./Components/TaskInput";
import TaskList from "./Components/TaskList";

function App() {

    const [task, setTask] = useState("");
    const [list, setList] = useState(() => {
    const savedList = localStorage.getItem("todoList");

    return savedList ? JSON.parse(savedList) : [];
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(list));
  }, [list]);

  function addTask() {
    if (task.trim() !== "") {
      setList([...list, {
        id: Date.now(),
        text: task,
        completed: false
      }]);

      setTask("");
    }
  }

  function editTask(item) {
    setTask(item.text);
    setEditId(item.id);
  }

  function saveTask() {
    if (task.trim() !== "") {
      setList(
        list.map((item) =>
          item.id === editId
            ? { ...item, text: task }
            : item
        )
      );

      setTask("");
      setEditId(null);
    }
  }

  function deleteTask(id) {
    setList(list.filter((item) => item.id !== id));
  }

  function toggleTask(id) {
    setList(
      list.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  return (
    <div className="todo-box">

      <h1>My To Do List</h1>

      <TaskInput
        task={task}
        setTask={setTask}
        editId={editId}
        addTask={addTask}
        saveTask={saveTask}
      />

      <TaskList
        list={list}
        editTask={editTask}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>
  );
}

export default App;
