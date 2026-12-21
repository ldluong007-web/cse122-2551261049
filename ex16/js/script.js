let tasks = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Ôn tập JavaScript DOM", done: false }
];

const formEl = document.getElementById("todo-form");
const inputEl = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const footerEl = document.getElementById("todo-footer");

function renderTasks() {
  listEl.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = String(task.id);
    if (task.done) {
      li.classList.add("done");
    }

    const checkbox = document.createElement("span");
    checkbox.className = "checkbox-box";

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "Xoá";

    li.append(checkbox, label, deleteBtn);
    listEl.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  footerEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = inputEl.value.trim();
  if (!title) return;

  tasks.push({ id: Date.now(), title, done: false });
  inputEl.value = "";
  inputEl.focus();
  renderTasks();
});

listEl.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);
  if (event.target.closest(".delete-btn")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    const target = tasks.find((task) => task.id === id);
    if (target) {
      target.done = !target.done;
    }
  }

  renderTasks();
});

renderTasks();
