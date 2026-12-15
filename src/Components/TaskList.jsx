import TaskItem from "./TaskItem.jsx";
function TaskList({list,editTask,deleteTask,toggleTask}) {
  return (
    <ul>
      {list.map((item) => (
        <TaskItem
          key={item.id}
          item={item}
          editTask={editTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
 