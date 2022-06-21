import React, { useState } from "react";
import TasksList from "./TasksList";
const TasksContainer = () => {
  const [tasks, setTasks] = useState([]);

  return (
    <div>{tasks.length === 0 ? <h2>No tasks found</h2> : <TasksList />}</div>
  );
};

export default TasksContainer;
