// === GHI CHÚ NGẮN / TODO-NOTE ===
const noteInput = document.getElementById("new-note");
const noteImageInput = document.getElementById("note-image");
const noteList = document.getElementById("todo-list-page");

let notes = JSON.parse(localStorage.getItem("notes") || "[]");

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  noteList.innerHTML = "";
  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = "note-item";
    li.innerHTML = `
      <div class="note-content">${note.text}</div>
      ${note.image ? `<img src="${note.image}" class="note-img" />` : ""}
      <div class="note-controls">
        <button class="btn btn-sm btn-danger" onclick="deleteNote(${index})">🗑 Xóa</button>
      </div>
    `;
    noteList.appendChild(li);
  });
}

function addNote() {
  const text = noteInput.value.trim();
  const image = noteImageInput.files[0];

  if (!text && !image) return;

  if (image) {
    const reader = new FileReader();
    reader.onload = function (e) {
      notes.push({ text, image: e.target.result });
      saveNotes();
      renderNotes();
    };
    reader.readAsDataURL(image);
  } else {
    notes.push({ text, image: null });
    saveNotes();
    renderNotes();
  }

  noteInput.value = "";
  noteImageInput.value = "";
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes();
}

renderNotes();

// === VIỆC CẦN LÀM ===
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(input) {
  if (!input) return "";
  const date = new Date(input);
  return date.toISOString().split("T")[0];
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  const today = new Date();
  today.setHours(0, 0, 0, 0); // reset về đầu ngày

  tasks.forEach((task, index) => {
    const taskDate = task.date ? new Date(task.date) : null;
    if (taskDate) taskDate.setHours(0, 0, 0, 0); // normalize task date

    const show =
      filter === "all" ||
      (filter === "today" && taskDate && taskDate.getTime() === today.getTime()) ||
      (filter === "upcoming" && taskDate && taskDate > today) ||
      (filter === "done" && task.done);

    if (!show) return;

    const li = document.createElement("li");
    li.className = `task-item list-group-item ${task.done ? "done" : ""}`;
    li.innerHTML = `
      <div>
        <strong>${task.text}</strong>
        <div class="task-date">${task.date || "Không hẹn ngày"}</div>
      </div>
      <div class="task-controls">
        <button class="btn btn-sm btn-success" onclick="toggleDone(${index})">✔</button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}


function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks(document.querySelector("#task-filter select")?.value || "all");
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks(document.querySelector("#task-filter select")?.value || "all");
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (!text) return;

  tasks.push({ text, date, done: false });
  taskInput.value = "";
  taskDate.value = "";
  saveTasks();
  renderTasks(document.querySelector("#task-filter select")?.value || "all");
});

function filterTasks(value) {
  renderTasks(value);
}

renderTasks();
