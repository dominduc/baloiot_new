document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

const email = document.getElementById("rg-email").value.trim().toLowerCase();
const password = document.getElementById("rg-password").value.trim();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!emailRegex.test(email)) {
    alert("Vui lòng nhập đúng định dạng Gmail (vd: example@gmail.com)");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự.");
    return;
  }

  // Lấy danh sách user từ localStorage (nếu có)
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Kiểm tra xem email đã tồn tại chưa
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    alert("Email này đã được đăng ký rồi. Vui lòng dùng email khác.");
    return;
  }

  // Thêm người dùng mới
  const newUser = { email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công! Chuyển sang đăng nhập...");
  window.location.href = "login.html";
});

