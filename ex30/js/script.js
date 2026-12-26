const STORAGE_KEY = "cse_tlu_ex30_assignments";
const MOCK_DELAY_MS = 150;

const SECTION_TITLES = {
  overview: "Bảng điều khiển học phần Web",
  students: "Quản lý sinh viên",
  assignments: "Quản lý bài tập",
  reports: "Báo cáo tổng hợp"
};

const INITIAL_STUDENTS = [
  { id: "2251172001", name: "Nguyễn Văn An", className: "64KTPM1", submitted: "30 / 30", status: "Hoàn thành", badgeTheme: "theme-success" },
  { id: "2251172002", name: "Trần Thị Bình", className: "64KTPM1", submitted: "27 / 30", status: "Đang học", badgeTheme: "theme-primary" },
  { id: "2251172003", name: "Lê Hoàng Cường", className: "64KTPM2", submitted: "25 / 30", status: "Đang học", badgeTheme: "theme-primary" },
  { id: "2251172004", name: "Phạm Minh Dũng", className: "64KTPM2", submitted: "18 / 30", status: "Cần nhắc nhở", badgeTheme: "theme-warning" },
  { id: "2251172005", name: "Hoàng Thu Hà", className: "64CNTT1", submitted: "30 / 30", status: "Hoàn thành", badgeTheme: "theme-success" }
];

const INITIAL_ASSIGNMENTS = [
  { title: "Bài 27: Card, Dialog & Accordion", chapter: "Chương 4: Bootstrap 6", due: "2026-12-24", status: "Đã nộp 96/128", badgeTheme: "theme-success" },
  { title: "Bài 28: Trình chiếu ảnh Carousel & Tabs", chapter: "Chương 4: Bootstrap 6", due: "2026-12-25", status: "Đang mở", badgeTheme: "theme-primary" },
  { title: "Bài 29: Bảng dữ liệu & Phân trang", chapter: "Chương 4: Bootstrap 6", due: "2026-12-25", status: "Đang mở", badgeTheme: "theme-primary" },
  { title: "Bài 30: Admin Dashboard tổng hợp", chapter: "Chương 4: Bootstrap 6", due: "2026-12-26", status: "Mới giao", badgeTheme: "theme-warning" }
];

const sidebarNav = document.getElementById("sidebarNav");
const navLinks = Array.from(sidebarNav.querySelectorAll("[data-section]"));
const viewPanels = Array.from(document.querySelectorAll("[data-view]"));
const pageTitleEl = document.getElementById("pageTitle");
const actionFeedbackEl = document.getElementById("actionFeedback");

const studentsBodyEl = document.getElementById("studentsBody");
const addDialog = document.getElementById("addAssignmentDialog");
const addForm = document.getElementById("addAssignmentForm");
const titleInput = document.getElementById("assignmentTitle");
const chapterSelect = document.getElementById("assignmentChapter");
const dueInput = document.getElementById("assignmentDue");
const titleFeedback = document.getElementById("assignmentFeedback");
const assignmentListEl = document.getElementById("assignmentList");
const assignmentCountBadgeEl = document.getElementById("assignmentCountBadge");

function delay(ms = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readStoredAssignments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredAssignments(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

async function mockFetchStudents() {
  await delay();
  return [...INITIAL_STUDENTS];
}

async function mockFetchAssignments() {
  await delay();
  const stored = readStoredAssignments();
  if (stored) return stored;
  writeStoredAssignments(INITIAL_ASSIGNMENTS);
  return [...INITIAL_ASSIGNMENTS];
}

async function mockCreateAssignment({ title, chapter, due }) {
  await delay();
  const current = readStoredAssignments() || [...INITIAL_ASSIGNMENTS];
  const created = {
    title,
    chapter,
    due,
    status: "Mới giao",
    badgeTheme: "theme-warning"
  };
  const updated = [created, ...current];
  writeStoredAssignments(updated);
  return updated;
}

function renderStudents(students) {
  studentsBodyEl.innerHTML = "";
  students.forEach((student) => {
    const tr = document.createElement("tr");
    [student.id, student.name, student.className, student.submitted].forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${student.badgeTheme}`;
    badge.textContent = student.status;
    statusTd.appendChild(badge);
    tr.appendChild(statusTd);

    studentsBodyEl.appendChild(tr);
  });
}

function renderAssignments(assignments) {
  assignmentListEl.innerHTML = "";
  assignments.forEach((item) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const infoWrap = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = item.title;
    const meta = document.createElement("div");
    meta.className = "fg-3 text-sm";
    meta.textContent = `${item.chapter} · Hạn: ${item.due}`;
    infoWrap.append(strong, meta);

    const badge = document.createElement("span");
    badge.className = `badge ${item.badgeTheme}`;
    badge.textContent = item.status;

    li.append(infoWrap, badge);
    assignmentListEl.appendChild(li);
  });

  assignmentCountBadgeEl.textContent = `${assignments.length} bài tập`;
}

async function switchSection(sectionKey) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.section === sectionKey;
    link.classList.toggle("active", isActive);
    link.classList.toggle("bg-primary", isActive);
    link.classList.toggle("rounded", isActive);
    link.classList.toggle("fg-opacity-50", !isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle("d-none", panel.dataset.view !== sectionKey);
  });

  if (SECTION_TITLES[sectionKey]) {
    pageTitleEl.textContent = SECTION_TITLES[sectionKey];
  }

  if (sectionKey === "students") {
    const students = await mockFetchStudents();
    renderStudents(students);
  } else if (sectionKey === "assignments") {
    const assignments = await mockFetchAssignments();
    renderAssignments(assignments);
  }
}

function validateTitle() {
  const value = titleInput.value.trim();
  if (value.length < 3) {
    titleInput.setAttribute("aria-invalid", "true");
    titleFeedback.textContent = "Tên bài tập phải có ít nhất 3 ký tự.";
    titleFeedback.className = "text-sm mt-1 fg-danger";
    return false;
  }
  titleInput.setAttribute("aria-invalid", "false");
  titleFeedback.textContent = "";
  titleFeedback.className = "text-sm mt-1";
  return true;
}

sidebarNav.addEventListener("click", (event) => {
  const link = event.target.closest("[data-section]");
  if (!link) return;
  event.preventDefault();
  switchSection(link.dataset.section);
});

titleInput.addEventListener("input", validateTitle);

addForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const isTitleValid = validateTitle();
  const isFormValid = addForm.checkValidity();

  if (!isTitleValid || !isFormValid) {
    addForm.reportValidity();
    return;
  }

  const title = titleInput.value.trim();
  const chapter = chapterSelect.value;
  const due = dueInput.value;

  const submitBtn = addForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const updatedAssignments = await mockCreateAssignment({ title, chapter, due });
    renderAssignments(updatedAssignments);

    actionFeedbackEl.textContent = `Đã thêm "${title}" (${chapter} · Hạn: ${due}).`;
    actionFeedbackEl.classList.remove("d-none");

    addForm.reset();
    titleInput.removeAttribute("aria-invalid");
    addDialog.close();
    await switchSection("assignments");
  } finally {
    submitBtn.disabled = false;
  }
});

mockFetchAssignments().then(renderAssignments);
