import axios from "axios";
import React, { useState } from "react";
import TaskForm from "./TaskForm";
const AddTask = (props) => {
  const { addItem } = props;
  const [isSaved, setIsSaved] = useState(false);

  const formSubmit = (task) => {
    // console.log("form submit ", task);
    axios
      .post("http://localhost:3033/api/tasks", task)
      .then((response) => {
        const result = response.data;
        // console.log(result);

        addItem(result);
        setIsSaved(true);
      })
      .catch((err) => {
        alert(err.message);
      });

    //for the axios post method, first argument is url and the second argument is object
  };

  const toggleIsSaved = () => {
    setIsSaved(false);
  };

  return (
    <div>
      <h2>Add Task</h2>
      <TaskForm
        formSubmit={formSubmit}
        isSaved={isSaved}
        toggleIsSaved={toggleIsSaved}
      />
    </div>
  );
};

export default AddTask;
