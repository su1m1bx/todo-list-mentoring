const todos = [];

function renderTodos(data) {
  const list = document.getElementById("todo-list");

  list.innerHTML = "";

  data.forEach((todo, index) => {
    list.innerHTML += `
      <div>
        <input 
          type="checkbox"
          ${todo.done ? "checked" : ""}
          onchange="toggleTodo(${index})"
        >

        <span style="
          text-decoration: ${todo.done ? "line-through" : "none"};
        ">
          ${todo.text}
        </span>

        <button onclick="deleteTodo(${index})">
          삭제
        </button>
      </div>
    `;
  });
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;

  renderTodos(todos);
}

function deleteTodo(index) {
  todos.splice(index, 1);

  renderTodos(todos);
}

document.getElementById("add-btn").addEventListener("click", function () {

  const input = document.getElementById("todo-input");

  const text = input.value.trim();

  if (text === "") {
    return;
  }

  todos.push({
    text: text,
    done: false
  });

  renderTodos(todos);

  input.value = "";
});

document.getElementById("search-btn").addEventListener("click", function () {

  const keyword = document.getElementById("search-input").value.trim();

  const filtered = todos.filter((todo) =>
    todo.text.includes(keyword)
  );

  renderTodos(filtered);
});