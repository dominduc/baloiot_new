let activeTool = "pen";
const canvas = document.getElementById("mindmap-canvas-editor");
const ctx = canvas.getContext("2d");

let drawing = false;
let prevX = 0, prevY = 0;

// === Pointer events hỗ trợ stylus, chuột, cảm ứng ===
canvas.addEventListener("pointerdown", (e) => {
  const rect = canvas.getBoundingClientRect();
  prevX = e.clientX - rect.left;
  prevY = e.clientY - rect.top;
  drawing = true;

  // Capture pointer (hỗ trợ stylus giữ nét khi rê nhanh)
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointerup", (e) => {
  drawing = false;
  canvas.releasePointerCapture(e.pointerId);
});

canvas.addEventListener("pointerout", () => drawing = false);

canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ctx.beginPath();
  ctx.moveTo(prevX, prevY);
  ctx.lineTo(x, y);
  ctx.lineCap = "round";

  switch (activeTool) {
    case "pen":
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;
      break;
    case "marker":
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 6;
      break;
    case "highlight":
      ctx.strokeStyle = "rgba(255,255,0,0.4)";
      ctx.lineWidth = 12;
      break;
    case "eraser":
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 20;
      break;
  }

  ctx.stroke();
  prevX = x;
  prevY = y;
});

// === Đổi công cụ ===
function setTool(tool) {
  activeTool = tool;
}

// === Xóa trắng canvas ===
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// === Lưu sơ đồ ===
function saveMindmap() {
  const dataUrl = canvas.toDataURL();
  const name = prompt("Nhập tên sơ đồ:");
  if (!name) return;

  let maps = JSON.parse(localStorage.getItem("mindmaps") || "[]");
  maps.push({ name, imageData: dataUrl });
  localStorage.setItem("mindmaps", JSON.stringify(maps));

  loadMindmapList();
  updateMainPreview();
}

// === Danh sách sơ đồ ===
function loadMindmapList() {
  const container = document.getElementById("mindmap-list");
  if (!container) return;

  container.innerHTML = "";
  const maps = JSON.parse(localStorage.getItem("mindmaps") || "[]");

  maps.forEach((map, index) => {
    const item = document.createElement("div");
    item.innerHTML = `
      <div class="border rounded p-2 bg-light text-center">
        <img src="${map.imageData}" width="120" class="mb-2"/>
        <div class="small mb-1">${map.name}</div>
        <button class="btn btn-sm btn-outline-primary" onclick="loadMindmap(${index})">🖊️ Mở</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteMindmap(${index})">🗑️</button>
      </div>
    `;
    container.appendChild(item);
  });
}

// === Tải sơ đồ lên canvas ===
function loadMindmap(index) {
  const maps = JSON.parse(localStorage.getItem("mindmaps") || "[]");
  const image = new Image();
  image.onload = () => ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.src = maps[index].imageData;
}

// === Xóa sơ đồ ===
function deleteMindmap(index) {
  let maps = JSON.parse(localStorage.getItem("mindmaps") || "[]");
  maps.splice(index, 1);
  localStorage.setItem("mindmaps", JSON.stringify(maps));
  loadMindmapList();
  updateMainPreview();
}

// === Cập nhật ảnh ngoài trang chính ===
function updateMainPreview() {
  const latest = JSON.parse(localStorage.getItem("mindmaps") || "[]").at(-1);
  if (latest && document.getElementById("mindmap-preview")) {
    document.getElementById("mindmap-preview").src = latest.imageData;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadMindmapList();
  updateMainPreview();
});
