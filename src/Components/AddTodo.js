import React from "react";

function AddTodo(props) {
  const [title, setTitle] = React.useState("");
  const [desc, setDesc] = React.useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Title or Description cannot be blank");
    } else {
      props.addTodo(title, desc);
      setDesc("");
      setTitle("");
    }
  };

  return (
    <div className="container my-3">
      <h3 className="text-center">Add a Todo</h3>
      <form onSubmit={submit}>
        <div className="my-3">
          <label htmlFor="title" className="form-label">
            Todo title
          </label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            placeholder="Please Enter the Todo"
          />
        </div>
        <div className="my-3">
          <label htmlFor="description" className="form-label">
            Todo description
          </label>
          <input
            type="text"
            className="form-control"
            value={desc}
            onChange={(e) => {
              setDesc(e.target.value);
            }}
            placeholder="Please Enter the Description"
          />
        </div>
        <button type="submit" className="btn btn-success" onClick={submit}>
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
