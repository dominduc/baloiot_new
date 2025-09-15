
  // Bấm từng ô
  document.getElementById("mindmap-section").onclick = () => showSubpage("mindmap");
  document.getElementById("note-section").onclick = () => showSubpage("note");
  document.getElementById("music-section").onclick = () => showSubpage("music");
  document.getElementById("todo-section").onclick = () => showSubpage("todo");

  function showSubpage(key) {
    document.querySelector("main").classList.add("hidden");

    // Ẩn tất cả subpages
    document.querySelectorAll(".subpage").forEach(el => el.classList.add("hidden"));

    // Hiện đúng trang cần
    document.getElementById("subpage-" + key).classList.remove("hidden");
  }

  function goBack() {
    // Ẩn subpages, hiện lại main
    document.querySelectorAll(".subpage").forEach(el => el.classList.add("hidden"));
    document.querySelector("main").classList.remove("hidden");
  }
