// Gọi hàm khởi tạo các chức năng
initNotes();
initTodoList();
initMindMap();
initMusicPlayer();
initBackgroundChanger();
initMascot();
    
function openMusicPage() {
  document.querySelector("main.grid-utilities")?.classList.add("hidden");
  document.getElementById("subpage-music")?.classList.remove("hidden");
}
