import React, { useState, useEffect } from "react";
import axios from "axios";
import TasksList from "./TasksList";
const TasksContainer = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3033/api/tasks")
      .then((response) => {
        // here response is a variable and we can can call it with anyname.  it gets the response from server
        // please dont forget to run the backend server // node app.js
        const result = response.data;
        // console.log(result);
        setTasks(result);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }, []);

  return (
    <div>{tasks.length === 0 ? <h2>No tasks found</h2> : <TasksList />}</div>
  );
};

export default TasksContainer;
