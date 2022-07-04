import axios from "axios";
import React from "react";
import TaskForm from "./TaskForm";
const AddTask = (props) => {
  const { addItem } = props;
  const formSubmit = (task) => {
    // console.log("form submit ", task);
    axios
      .post("http://localhost:3033/api/tasks", task)
      .then((response) => {
        const result = response.data;
        // console.log(result);

        addItem(result);
      })
      .catch((err) => {
        alert(err.message);
      });

    //for the axios post method, first argument is url and the second argument is object
  };
  return (
    <div>
      <h2>Add Task</h2>
      <TaskForm formSubmit={formSubmit} />
    </div>
  );
};

export default AddTask;
