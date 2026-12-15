function TaskItem({ item,editTask,deleteTask,toggleTask}) {
  return (
    <li>

      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => toggleTask(item.id)}
      />

      <span className={item.completed ? "completed" : ""}>
        {item.text}
      </span>

      <button onClick={() => editTask(item)}>
        Edit
      </button>

      <button onClick={() => deleteTask(item.id)}>
        Delete
      </button>

    </li>
  );
}

export default TaskItem;
