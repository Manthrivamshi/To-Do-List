let tasks = [];
let editIndex = null;
let currentFilter = "all";

function addOrUpdateTask() {
  const taskInput = document.getElementById("taskInput");
  const dueDate = document.getElementById("dueDate").value;
  const content = taskInput.value.trim();

  if (!content) return;

  if (editIndex !== null) {
    tasks[editIndex].content = content;
    tasks[editIndex].dueDate = dueDate;
    editIndex = null;
  } else {
    tasks.push({ content, dueDate, completed: false });
  }

  taskInput.value = "";
  document.getElementById("dueDate").value = "";
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.content.toLowerCase().includes(searchTerm);
    const matchesFilter =
      currentFilter === "all" ||
      (currentFilter === "completed" && task.completed) ||
      (currentFilter === "pending" && !task.completed);
    return matchesSearch && matchesFilter;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "bg-base-100 p-3 rounded shadow flex justify-between items-center";

    li.innerHTML = `
      <div class="flex items-center">
        <input type="checkbox" class="checkbox mr-2" ${task.completed ? "checked" : ""} onchange="toggleComplete(${index})" />
        <div>
          <span class="${task.completed ? "line-through text-gray-400" : ""}">${task.content}</span>
          ${task.dueDate ? `<small class="ml-2 text-sm text-gray-500">(${task.dueDate})</small>` : ""}
        </div>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-sm btn-info" onclick="editTask(${index})">Edit</button>
        <button class="btn btn-sm btn-error" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateStats();
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById("taskInput").value = task.content;
  document.getElementById("dueDate").value = task.dueDate;
  editIndex = index;
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

function filterTasks(filter) {
  currentFilter = filter;
  renderTasks();
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("stats").textContent =
    `Total: ${total} | Completed: ${completed} | Pending: ${pending} | Done: ${percent}%`;
}

function toggleTheme() {
  const html = document.documentElement;
  html.setAttribute("data-theme", html.getAttribute("data-theme") === "light" ? "dark" : "light");
}

function showShortcuts() {
  document.getElementById("shortcutsModal").showModal();
}

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "Enter") {
    addOrUpdateTask();
  }
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "d") {
    deleteAllTasks();
  }
  if (e.ctrlKey && e.key.toLowerCase() === "f") {
    e.preventDefault();
    document.getElementById("searchInput").focus();
  }
  if (e.ctrlKey && e.key.toLowerCase() === "t") {
    toggleTheme();
  }
});

renderTasks();
