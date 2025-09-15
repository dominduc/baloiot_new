let taskNotes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  const list = document.getElementById("todo-list-page");
  list.innerHTML = "";

  // Tự động chuyển dữ liệu cũ (string) sang object
  notes = notes.map(note =>
    typeof note === "string" ? { content: note } : note
  );

  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item note-item";

    let html = `<div class="note-content">${note.content}</div>`;

    if (note.image) {
      html += `
        <img src="${note.image}" alt="ảnh ghi chú"
             onclick="openImageModal('${note.image}')"
             style="cursor: pointer;">
      `;
    }

    html += `
      <div class="note-controls">
        <button class="btn btn-sm btn-danger" onclick="deleteNote(${index})">🗑️</button>
      </div>
    `;

    li.innerHTML = html;
    list.appendChild(li);
  });
}

function addNote() {
  const input = document.getElementById("new-note");
  const fileInput = document.getElementById("note-image");
  const content = input.value.trim();
  const file = fileInput.files[0];

  if (!content && !file) return;

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      notes.push({ content, image: e.target.result });
      saveAndReset();
    };
    reader.readAsDataURL(file);
  } else {
    notes.push({ content, image: null });
    saveAndReset();
  }

  function saveAndReset() {
    saveNotes();
    input.value = "";
    fileInput.value = "";
    renderNotes();
  }
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes();
}

// Mở modal ảnh
function openImageModal(src) {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-image");
  modal.style.display = "flex";
  modalImg.src = src;
}

// Đóng modal ảnh
function closeImageModal() {
  const modal = document.getElementById("image-modal");
  modal.style.display = "none";
}

// Gắn sự kiện sau khi DOM load xong
document.addEventListener("DOMContentLoaded", () => {
  renderNotes();

  const modal = document.getElementById("image-modal");
  const modalClose = document.querySelector(".modal-close");
  const modalImage = document.getElementById("modal-image");

  // Khi click vào nền modal -> đóng
  modal.addEventListener("click", closeImageModal);

  // Khi click vào nút X -> đóng (và ngăn lan)
  modalClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeImageModal();
  });

  // Ngăn ảnh cũng bị click -> đóng
  modalImage.addEventListener("click", (e) => {
    e.stopPropagation();
  });
});
