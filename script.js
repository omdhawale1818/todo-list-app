const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render Todos
function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;

    li.innerHTML = `
      <div class="todo-left">
        <input type="checkbox" class="toggle" ${todo.completed ? "checked" : ""}>
        <span class="${todo.completed ? "completed" : ""}">
          ${todo.text}
        </span>
      </div>

      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    todoList.appendChild(li);
  });
}

// Add Todo
form.addEventListener("submit", e => {
  e.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);

  saveTodos();
  renderTodos();

  input.value = "";
});

// Event Delegation
todoList.addEventListener("click", e => {
  const li = e.target.closest(".todo-item");

  if (!li) return;

  const id = Number(li.dataset.id);
  const todo = todos.find(t => t.id === id);

  // Delete
  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter(t => t.id !== id);
  }

  // Edit
  if (e.target.classList.contains("edit-btn")) {
    const newText = prompt("Edit task:", todo.text);

    if (newText !== null && newText.trim() !== "") {
      todo.text = newText.trim();
    }
  }

  // Toggle Complete
  if (e.target.classList.contains("toggle")) {
    todo.completed = e.target.checked;
  }

  saveTodos();
  renderTodos();
});

// Filter Todos
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document
      .querySelector(".filter-btn.active")
      .classList.remove("active");

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderTodos();
  });
});

// Initial Render
renderTodos();