const SECTION_TITLES = {
  overview: "Bảng điều khiển học phần Web",
  students: "Quản lý sinh viên",
  assignments: "Quản lý bài tập",
  reports: "Báo cáo tổng hợp"
};

const sidebarNav = document.getElementById("sidebarNav");
const navLinks = Array.from(sidebarNav.querySelectorAll("[data-section]"));
const viewPanels = Array.from(document.querySelectorAll("[data-view]"));
const pageTitleEl = document.getElementById("pageTitle");
const actionFeedbackEl = document.getElementById("actionFeedback");

const addDialog = document.getElementById("addAssignmentDialog");
const addForm = document.getElementById("addAssignmentForm");
const titleInput = document.getElementById("assignmentTitle");
const chapterSelect = document.getElementById("assignmentChapter");
const dueInput = document.getElementById("assignmentDue");
const titleFeedback = document.getElementById("assignmentFeedback");
const assignmentListEl = document.getElementById("assignmentList");
const assignmentCountBadgeEl = document.getElementById("assignmentCountBadge");

function switchSection(sectionKey) {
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

function createAssignmentItem(title, chapter, due) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const infoWrap = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = title;
  const meta = document.createElement("div");
  meta.className = "fg-3 text-sm";
  meta.textContent = `${chapter} · Hạn: ${due}`;
  infoWrap.append(strong, meta);

  const badge = document.createElement("span");
  badge.className = "badge theme-warning";
  badge.textContent = "Mới giao";

  li.append(infoWrap, badge);
  return li;
}

sidebarNav.addEventListener("click", (event) => {
  const link = event.target.closest("[data-section]");
  if (!link) return;
  event.preventDefault();
  switchSection(link.dataset.section);
});

titleInput.addEventListener("input", validateTitle);

addForm.addEventListener("submit", (event) => {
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

  const newItem = createAssignmentItem(title, chapter, due);
  assignmentListEl.prepend(newItem);

  const total = assignmentListEl.querySelectorAll("li").length;
  assignmentCountBadgeEl.textContent = `${total} bài tập`;

  actionFeedbackEl.textContent = `Đã thêm "${title}" (${chapter} · Hạn: ${due}).`;
  actionFeedbackEl.classList.remove("d-none");

  addForm.reset();
  titleInput.removeAttribute("aria-invalid");
  addDialog.close();
  switchSection("assignments");
});
