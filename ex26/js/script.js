const formEl = document.getElementById("frmClb");
const hoTenEl = document.getElementById("hoTen");
const maSvEl = document.getElementById("maSv");
const emailEl = document.getElementById("email");
const lopEl = document.getElementById("lop");
const camKetEl = document.getElementById("camKet");
const ketQuaEl = document.getElementById("ketQua");

const requiredFields = [hoTenEl, maSvEl, emailEl, camKetEl];

function syncInvalidState(field) {
  field.setAttribute("aria-invalid", field.checkValidity() ? "false" : "true");
}

function getSelectedSkill() {
  const checked = formEl.querySelector('input[name="kn"]:checked');
  return checked ? checked.value : "";
}

function hideResult() {
  ketQuaEl.textContent = "";
  ketQuaEl.classList.add("d-none");
}

requiredFields.forEach((field) => {
  field.addEventListener("input", () => syncInvalidState(field));
  field.addEventListener("change", () => syncInvalidState(field));
});

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  requiredFields.forEach(syncInvalidState);

  if (!formEl.checkValidity()) {
    formEl.reportValidity();
    return;
  }

  const hoTen = hoTenEl.value.trim();
  const maSv = maSvEl.value.trim();
  const lop = lopEl.value;
  const kyNang = getSelectedSkill();

  ketQuaEl.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQuaEl.classList.remove("d-none");
});

formEl.addEventListener("reset", () => {
  hideResult();
  requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
});
