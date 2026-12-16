import { useState } from "react";

function TodoList() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (todo.trim() === "") {
      alert("Todo cannot be empty!");
      return;
    }

    setTodos([...todos, todo.trim()]);
    setTodo("");
  };

    const handleDelete = (index) => {
        if(confirm("Are you sure you want to delete this item?")) {
            setTodos(todos.filter((_, i) => i !== index));
        }
    };
  

  return (
    <div className="todo-card">
      <div className="todo-header">
        <h1>TODO LIST</h1>
        <span className="task-count">{todos.length} {todos.length === 1 ? "task" : "tasks"}</span>
      </div>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      {todos.length === 0 && (
        <div className="empty-state">
          <p>No todos yet!</p>
          <span>Add your first task above to get started.</span>
        </div>
      )}

      <ul className="todo-list">
        {todos.map((item, i) => (
          <li key={i} className="todo-item">
            <span className="todo-text">{item}</span>
            <button
              className="delete-btn"
              onClick={() => handleDelete(i)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
