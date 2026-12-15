function TaskInput({ task, setTask, editId, addTask, saveTask }) {
  return (
    <div className="input-box">
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      {editId === null ? (
        <button onClick={addTask}>Add</button>
      ) : (
        <button onClick={saveTask}>Save Changes</button>
      )}
    </div>
  );
}

export default TaskInput;