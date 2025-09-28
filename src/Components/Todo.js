import React from "react";

function Todo({ todo, onDelete }) {
  return (
    <div>
      <h4>{todo.name}</h4>
      <p>{todo.description}</p>
      {/* here on click method i am not directly calling on delete as if will direcly call the method during loading on the page */}
      <button
        className="btn btn-sm btn-danger"
        onClick={() => {
          onDelete(todo);
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default Todo;
