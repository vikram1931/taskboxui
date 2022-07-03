import React from "react";
import TaskForm from "./TaskForm";
const AddTask = () => {
  const formSubmit = (task) => {
    console.log("form submit ", task);
  };
  return (
    <div>
      <h2>Add Task</h2>
      <TaskForm formSubmit={formSubmit} />
    </div>
  );
};

export default AddTask;
