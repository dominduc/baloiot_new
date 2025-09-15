document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

const email = document.getElementById("lg-email").value.trim().toLowerCase();
const password = document.getElementById("lg-password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Tìm người dùng khớp email và password
  const matchedUser = users.find(user => user.email === email && user.password === password);

  if (!matchedUser) {
    errorMsg.textContent = "Email hoặc mật khẩu không đúng.";
    return;
  }

  console.log("Người dùng đăng nhập:", email, password);
console.log("Danh sách users lưu:", users);

  // Đăng nhập thành công
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(matchedUser));
  window.location.href = "index.html";
});
