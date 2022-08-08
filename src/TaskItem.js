import React, { useState } from "react";
import axios from "axios";
const TaskItem = (props) => {
  const [toggle, setToggle] = useState(false);
  const { id, title, status, removeItem } = props;

  const handleRemove = (id) => {
    //console.log("handle remove", id);

    const confirmRemove = window.confirm("Are you sure");
    if (confirmRemove) {
      axios
        .delete(`http://localhost:3033/api/tasks/${id}`)
        .then((response) => {
          const result = response.data;
          console.log(result);
        })
        .catch((error) => {
          alert(error.message);
        });
    }
    removeItem(id);
  };

  const handleToggle = () => {
    const result = !toggle;
    setToggle(result);
  };
  return (
    <div>
      <h2>{title}</h2>
      <button onClick={handleToggle}>edit</button>
      <button
        onClick={() => {
          handleRemove(id);
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default TaskItem;
