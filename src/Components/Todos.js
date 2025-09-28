import React from "react";
import Todo from "./Todo";

function Todos(props) {
  let footerStyle = {
    minHeight: "70vh",
  };

  return (
    <div className="container my-3" style={footerStyle}>
      <h3 className="text-center">Todo's List</h3>
      {props.tasks.length === 0
        ? "No Tasks to display"
        : props.tasks.map((todo) => {
            return (
              <>
                <Todo todo={todo} key={todo.id} onDelete={props.onDelete} />{" "}
                <hr />
              </>
            );
          })}
    </div>
  );
}

export default Todos;
