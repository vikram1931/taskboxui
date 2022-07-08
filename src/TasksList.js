import React from "react";
import TaskItem from "./TaskItem";
const TasksList = (props) => {
  const { tasks, removeItem } = props;
  return (
    <div>
      {tasks.length === 0 ? (
        <>
          {" "}
          <h2>No tasks found</h2> <p>Add your first task</p>
        </>
      ) : (
        <>
          <h2>My Tasks -{tasks.length}</h2>

          {tasks.map((task) => {
            return <TaskItem key={task.id} {...task} removeItem={removeItem} />;
          })}
        </>
      )}
    </div>
  );
};

export default TasksList;
// when the user clicks on the submit button , we need to send that particular data to the server
//within the request body, we use post method and use url

//when we send the request as an object, the server will insert the data in to the database and the
//database will send the information back to the server
