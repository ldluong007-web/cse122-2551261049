const formEl = document.getElementById("register-form");
const fullnameEl = document.getElementById("fullname");
const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");
const confirmPasswordEl = document.getElementById("confirm-password");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFullname(value) {
  if (value.trim().length < 2) {
    return "Họ và tên phải có ít nhất 2 ký tự";
  }
  return "";
}

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Email không được để trống";
  if (!trimmed.includes("@")) return "Email không hợp lệ (thiếu @)";
  if (!EMAIL_REGEX.test(trimmed)) return "Email không hợp lệ (thiếu tên miền)";
  return "";
}

function validatePassword(value) {
  if (value.length < 6) {
    return "Mật khẩu phải có ít nhất 6 ký tự";
  }
  return "";
}

function validateConfirmPassword(value) {
  if (!value) return "Vui lòng nhập lại mật khẩu";
  if (value !== passwordEl.value) return "Mật khẩu xác nhận không khớp";
  return "";
}

function showValidation(inputEl, validator) {
  const feedbackEl = document.getElementById(`feedback-${inputEl.id}`);
  const errorMessage = validator(inputEl.value);

  if (errorMessage) {
    inputEl.classList.add("error");
    inputEl.classList.remove("valid");
    feedbackEl.className = "feedback error";
    feedbackEl.textContent = `✗ ${errorMessage}`;
    return false;
  }

  inputEl.classList.add("valid");
  inputEl.classList.remove("error");
  feedbackEl.className = "feedback valid";
  feedbackEl.textContent = "✓ Hợp lệ";
  return true;
}

fullnameEl.addEventListener("input", () => showValidation(fullnameEl, validateFullname));
emailEl.addEventListener("input", () => showValidation(emailEl, validateEmail));
passwordEl.addEventListener("input", () => {
  showValidation(passwordEl, validatePassword);
  if (confirmPasswordEl.value !== "") {
    showValidation(confirmPasswordEl, validateConfirmPassword);
  }
});
confirmPasswordEl.addEventListener("input", () =>
  showValidation(confirmPasswordEl, validateConfirmPassword)
);

formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    showValidation(fullnameEl, validateFullname),
    showValidation(emailEl, validateEmail),
    showValidation(passwordEl, validatePassword),
    showValidation(confirmPasswordEl, validateConfirmPassword)
  ];

  if (results.every(Boolean)) {
    alert("Đăng ký thành công!");
  }
});
