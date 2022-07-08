import React, { useState, useEffect } from "react";
import axios from "axios";
import TasksList from "./TasksList";
import AddTask from "./AddTask";
const TasksContainer = () => {
  const [tasks, setTasks] = useState([]);

  const addItem = (task) => {
    setTasks([...tasks, task]);
  };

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
        //err object has property called as 'message' just like the response object has property called as 'data'
        alert(error.message);
      });
  }, []);

  const removeItem = (id) => {
    const result = tasks.filter((task) => {
      return task.id !== id;
    });
    setTasks(result);
  };

  return (
    <>
      <TasksList tasks={tasks} removeItem={removeItem} />
      <AddTask addItem={addItem} />
    </>
  );
};

export default TasksContainer;
