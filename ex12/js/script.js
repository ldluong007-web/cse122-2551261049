const form = document.getElementById("form-lich");
const namHienThi = document.getElementById("nam");
const thangHienThi = document.getElementById("thang");
const ngayHienThi = document.getElementById("ngay");
const thuHienThi = document.getElementById("thu");
const loiChao = document.getElementById("loi-chao");

const tenThu = [
  "Chủ Nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

function capNhatLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function capNhatLich(ngay, thang, nam) {
  const ngayDaChon = new Date(nam, thang - 1, ngay);

  if (
    ngayDaChon.getFullYear() !== nam ||
    ngayDaChon.getMonth() !== thang - 1 ||
    ngayDaChon.getDate() !== ngay
  ) {
    alert("Ngày, tháng hoặc năm không hợp lệ!");
    return;
  }

  namHienThi.textContent = nam;
  thangHienThi.textContent = "Tháng " + thang;
  ngayHienThi.textContent = ngay;
  thuHienThi.textContent = tenThu[ngayDaChon.getDay()];
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(document.getElementById("nhap-ngay").value);
  const thang = Number(document.getElementById("nhap-thang").value);
  const nam = Number(document.getElementById("nhap-nam").value);

  if (!ngay || !thang || !nam) {
    alert("Vui lòng nhập đầy đủ Ngày, Tháng và Năm!");
    return;
  }

  capNhatLich(ngay, thang, nam);
});

capNhatLoiChao();
*** End Patch
 
