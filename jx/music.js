// Music Player Script - Đơn giản, dễ dùng, hoạt động tốt với giao diện mới

let musicList = [];
let currentIndex = 0;
let isPlaying = false;

// Lấy các phần tử giao diện
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const volumeControl = document.getElementById('volume-control');
const playbackRate = document.getElementById('playback-rate');
const fileUpload = document.getElementById('file-upload');
const musicListEl = document.getElementById('music-list');
const currentSongEl = document.getElementById('current-song');
const seekBar = document.getElementById('seek-bar');

// Hiển thị danh sách nhạc
function renderMusicList() {
  if (!musicListEl) return;
  musicListEl.innerHTML = '';
  musicList.forEach((song, idx) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center' + (idx === currentIndex ? ' active' : '');
    li.textContent = song.name;
    li.style.cursor = 'pointer';
    li.onclick = () => {
      currentIndex = idx;
      loadSong(currentIndex);
      playSong();
    };
    musicListEl.appendChild(li);
  });
}

// Tải bài hát
function loadSong(index) {
  if (!audio || musicList.length === 0) {
    if (currentSongEl) currentSongEl.textContent = 'Chưa chọn bài hát';
    return;
  }
  const song = musicList[index];
  audio.src = URL.createObjectURL(song.file);
  if (currentSongEl) currentSongEl.textContent = song.name;
  renderMusicList();
}

// Phát nhạc
function playSong() {
  if (!audio || musicList.length === 0) return;
  audio.play();
  isPlaying = true;
  if (playBtn) playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
}

// Tạm dừng
function pauseSong() {
  if (!audio) return;
  audio.pause();
  isPlaying = false;
  if (playBtn) playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
}

// Bài tiếp theo
function nextSong() {
  if (musicList.length === 0) return;
  currentIndex = (currentIndex + 1) % musicList.length;
  loadSong(currentIndex);
  playSong();
}

// Bài trước
function prevSong() {
  if (musicList.length === 0) return;
  currentIndex = (currentIndex - 1 + musicList.length) % musicList.length;
  loadSong(currentIndex);
  playSong();
}

// Sự kiện nút
if (playBtn) playBtn.onclick = () => { isPlaying ? pauseSong() : playSong(); };
if (nextBtn) nextBtn.onclick = nextSong;
if (prevBtn) prevBtn.onclick = prevSong;

// Sự kiện chọn file nhạc
if (fileUpload) fileUpload.onchange = (e) => {
  const files = Array.from(e.target.files);
  files.forEach(file => {
    musicList.push({ name: file.name, file });
  });
  if (musicList.length === files.length) {
    // Nếu là lần đầu, tự động load bài đầu tiên
    loadSong(0);
  }
  renderMusicList();
};

// Khi bài hát kết thúc, tự động chuyển bài
if (audio) audio.onended = nextSong;

// Điều chỉnh âm lượng
if (volumeControl) volumeControl.oninput = (e) => {
  if (audio) audio.volume = parseFloat(e.target.value);
};

// Điều chỉnh tốc độ phát
if (playbackRate) playbackRate.onchange = (e) => {
  if (audio) audio.playbackRate = parseFloat(e.target.value);
};

// Thanh tua
if (audio) {
  audio.ontimeupdate = () => {
    if (!seekBar) return;
    seekBar.value = audio.currentTime || 0;
    seekBar.max = audio.duration || 1;
  };
}
if (seekBar) {
  seekBar.oninput = (e) => {
    if (audio) audio.currentTime = parseFloat(e.target.value);
  };
}

// Khi load lại trang, reset giao diện
window.addEventListener('DOMContentLoaded', () => {
  renderMusicList();
  loadSong(currentIndex);
  pauseSong();
});

const miniControls = document.getElementById('music-mini-controls');
const miniPlayBtn = document.getElementById('mini-play-btn');
const miniSongName = document.getElementById('mini-song-name');

// Hiển thị sóng nhạc mini
function updateMiniControls() {
  if (!miniControls || musicList.length === 0) return;
  miniControls.style.display = isPlaying ? 'flex' : 'none';

  if (miniSongName) {
    miniSongName.textContent = musicList[currentIndex]?.name || 'Đang phát...';
  }

  if (miniPlayBtn) {
    miniPlayBtn.innerHTML = isPlaying
      ? '<i class="bi bi-pause-fill"></i>'
      : '<i class="bi bi-play-fill"></i>';
  }

  // Sóng nhạc động khi đang phát
  const wave = document.getElementById('music-wave');
  if (wave) {
    if (isPlaying) {
      wave.classList.add('active');
    } else {
      wave.classList.remove('active');
    }
  }
}


function toggleMiniPlay() {
  isPlaying ? pauseSong() : playSong();
  updateMiniControls();
}

// Cập nhật sóng nhạc mỗi lần phát hoặc dừng
function playSong() {
  if (!audio || musicList.length === 0) return;
  audio.play();
  isPlaying = true;
  if (playBtn) playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
  updateMiniControls();
}

function pauseSong() {
  if (!audio) return;
  audio.pause();
  isPlaying = false;
  if (playBtn) playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
  updateMiniControls();
}

// Khi đổi bài → cập nhật tên
function loadSong(index) {
  if (!audio || musicList.length === 0) {
    if (currentSongEl) currentSongEl.textContent = 'Chưa chọn bài hát';
    return;
  }
  const song = musicList[index];
  audio.src = URL.createObjectURL(song.file);
  if (currentSongEl) currentSongEl.textContent = song.name;
  updateMiniControls(); // << thêm dòng này
  renderMusicList();
}

