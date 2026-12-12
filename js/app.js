/*
  Student Record Manager — LF 2026
  IMPORTANT: Replace YOUR_MUID below with your actual μLearn ID before submission.
*/

// Step 1: Array of student objects. Each object contains name, muid, course and marks.
const students = [
  { name: "Al Suhail", muid: "alsuhails@mulearn", course: "Computer Science", marks: 94 },
  { name: "Aarav Menon", muid: "ML26001", course: "Computer Science", marks: 88 },
  { name: "Ananya Nair", muid: "ML26002", course: "Data Science", marks: 96 },
  { name: "Devika Raj", muid: "ML26003", course: "Cyber Security", marks: 79 },
  { name: "Farhan Ali", muid: "ML26004", course: "Computer Science", marks: 85 },
  { name: "Ishaan Thomas", muid: "ML26005", course: "Data Science", marks: 91 },
  { name: "Meera Krishnan", muid: "ML26006", course: "Cyber Security", marks: 73 },
  { name: "Nikhil Das", muid: "ML26007", course: "Computer Science", marks: 67 },
  { name: "Parvathy S", muid: "ML26008", course: "Data Science", marks: 89 },
  { name: "Rahul Varma", muid: "ML26009", course: "Cyber Security", marks: 82 },
  { name: "Sneha Joseph", muid: "ML26010", course: "Computer Science", marks: 98 },
  { name: "Zoya Khan", muid: "ML26011", course: "Data Science", marks: 76 }
];

// Keep the current view separate from the original data.
let visibleStudents = [...students];

const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const courseFilter = document.getElementById("courseFilter");
const sortSelect = document.getElementById("sortSelect");
const minMarksInput = document.getElementById("minMarks");
const maxMarksInput = document.getElementById("maxMarks");
const emptyState = document.getElementById("emptyState");

// Fill the course dropdown using unique course names.
const courses = [...new Set(students.map(student => student.course))];
courses.forEach(course => {
  const option = document.createElement("option");
  option.value = course;
  option.textContent = course;
  courseFilter.appendChild(option);
});

// Create one table row for each student.
function renderStudents(records) {
  tableBody.innerHTML = "";

  records.forEach(student => {
    const row = document.createElement("tr");
    const initials = student.name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase();
    const performance = student.marks >= 90 ? "Excellent" : student.marks >= 80 ? "Very good" : student.marks >= 70 ? "Good" : "Needs focus";

    // Use textContent for user-provided data to avoid inserting it as HTML.
    const studentCell = document.createElement("td");
    studentCell.innerHTML = `<div class="student-cell"><span class="avatar">${initials}</span><span>${escapeHTML(student.name)}</span></div>`;

    const muidCell = document.createElement("td");
    muidCell.className = "muid";
    muidCell.textContent = student.muid;

    const courseCell = document.createElement("td");
    courseCell.innerHTML = `<span class="course-pill">${escapeHTML(student.course)}</span>`;

    const marksCell = document.createElement("td");
    marksCell.innerHTML = `<span class="mark-value">${student.marks}%</span>`;

    const performanceCell = document.createElement("td");
    performanceCell.innerHTML = `<span class="progress-track"><span class="progress-fill" style="display:block;width:${student.marks}%"></span></span><span class="performance">${performance}</span>`;

    row.append(studentCell, muidCell, courseCell, marksCell, performanceCell);
    tableBody.appendChild(row);
  });

  emptyState.hidden = records.length !== 0;
  document.querySelector(".table-wrap table").style.display = records.length ? "table" : "none";
  document.getElementById("recordCount").textContent = `${records.length} ${records.length === 1 ? "record" : "records"}`;
  document.getElementById("showingText").textContent = `Showing ${records.length} of ${students.length} students`;
  updateStats(records);
}

// Escape text before placing it in an HTML template.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// Step 4: Calculate statistics from the records currently shown.
function updateStats(records) {
  document.getElementById("totalStudents").textContent = records.length;

  // reduce() adds all marks; divide by the number of records for the average.
  const totalMarks = records.reduce((sum, student) => sum + student.marks, 0);
  const average = records.length ? (totalMarks / records.length).toFixed(1) : "0.0";
  document.getElementById("averageMarks").innerHTML = `${average}<span class="stat-unit">%</span>`;

  // find() gets the first student with the highest mark.
  const topper = records.length
    ? records.reduce((best, student) => student.marks > best.marks ? student : best)
    : null;

  document.getElementById("topperName").textContent = topper ? topper.name : "—";
  document.getElementById("topperMarks").textContent = topper ? `${topper.marks}% marks` : "No matching records";
}

// Step 2 + 3: Filter and sort, then re-render the table and statistics.
function applyFiltersAndSort() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCourse = courseFilter.value;
  const minMarks = Number(minMarksInput.value);
  const maxMarks = Number(maxMarksInput.value);

  // filter() narrows the original array using all selected conditions.
  visibleStudents = students.filter(student => {
    const matchesName = student.name.toLowerCase().includes(searchText);
    const matchesCourse = selectedCourse === "all" || student.course === selectedCourse;
    const matchesMarks = student.marks >= minMarks && student.marks <= maxMarks;
    return matchesName && matchesCourse && matchesMarks;
  });

  // sort() changes the copied filtered array, not the original students array.
  const sortValue = sortSelect.value;
  visibleStudents.sort((a, b) => {
    if (sortValue === "name-asc") return a.name.localeCompare(b.name);
    if (sortValue === "name-desc") return b.name.localeCompare(a.name);
    if (sortValue === "marks-asc") return a.marks - b.marks;
    return b.marks - a.marks;
  });

  document.getElementById("marksRangeText").textContent = `${minMarks}% – ${maxMarks}%`;
  renderStudents(visibleStudents);
}

// Event listeners update the screen whenever a control changes.
searchInput.addEventListener("input", applyFiltersAndSort);
courseFilter.addEventListener("change", applyFiltersAndSort);
sortSelect.addEventListener("change", applyFiltersAndSort);
document.getElementById("applyMarksBtn").addEventListener("click", () => {
  let min = Number(minMarksInput.value);
  let max = Number(maxMarksInput.value);
  min = Math.max(0, Math.min(100, min));
  max = Math.max(0, Math.min(100, max));
  if (min > max) [min, max] = [max, min];
  minMarksInput.value = min;
  maxMarksInput.value = max;
  applyFiltersAndSort();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  searchInput.value = "";
  courseFilter.value = "all";
  sortSelect.value = "name-asc";
  minMarksInput.value = 0;
  maxMarksInput.value = 100;
  applyFiltersAndSort();
});

// Step 1: Initial display.
renderStudents(visibleStudents);
