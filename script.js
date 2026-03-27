document.addEventListener("DOMContentLoaded", loadTasks);

// Add task
function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Enter a task!");
    return;
  }

  let task = {
    text: taskText,
    completed: false
  };

  let tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
  input.value = "";
}

// Get tasks
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Display tasks
function displayTasks(filter = "all") {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = getTasks();

  tasks.forEach((task, index) => {
    if (
      filter === "completed" && !task.completed ||
      filter === "pending" && task.completed
    ) return;

    let li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      ${task.text}
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Toggle complete
function toggleTask(index) {
  let tasks = getTasks();
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// Delete task
function deleteTask(index) {
  let tasks = getTasks();
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// Filter tasks
function filterTasks(type) {
  displayTasks(type);
}

// Load tasks
function loadTasks() {
  displayTasks();

  // Load dark mode
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
}