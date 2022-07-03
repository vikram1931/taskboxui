import React, { useState } from "react";

const TaskForm = () => {
  const { title, setTitle } = useState("");
  const { status, setStatus } = useState(false);
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={title} onChange={handleTitleChange} />
        <br />
        <input type="checkbox" checked={status} onChange={handleStatusChange} />
        <label>completed</label> <br />
        <input type="submit" value="save" />
      </form>
    </div>
  );
};

export default TaskForm;
