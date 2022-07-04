import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
const TaskForm = (props) => {
  const { formSubmit, isSaved, toggleIsSaved } = props;
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(false);
  const [id, setId] = useState(uuidv4());

  useEffect(() => {
    // console.log("is saved", isSaved);
    if (isSaved) {
      setId(uuidv4());
      setTitle("");
      setStatus(false);
      toggleIsSaved();
    }
  }, [isSaved]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      id: id,
      title: title,
      status: status,
    };
    //  console.log(formData);
    formSubmit(formData);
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
//installed UUID package to create a unique id for each task we generate

//npm install uuid
