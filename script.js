// Stored list of students loaded from backend or local fallback
let allStudents = [];

// Update live clock and date every second
function updateClockAndDate() {
    const el = document.getElementById("liveClockDate");
    if (!el) return;

    const now = new Date();
    const datePart = now.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
    const timePart = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    el.textContent = `${datePart} | ${timePart}`;
}

window.onload = function () {
    updateClockAndDate();
    setInterval(updateClockAndDate, 1000);
    loadStudents();
};

// Open and close Add Student modal
function openAddModal() {
    document.getElementById("addStudentModal").classList.add("show");
}

function closeAddModal() {
    document.getElementById("addStudentModal").classList.remove("show");
}

// Fetch students from api.php
function loadStudents() {
    fetch("api.php")
        .then(res => res.json())
        .then(data => {
            allStudents = Array.isArray(data) ? data : [];
            updateStats(allStudents);
            applyFilters();
        })
        .catch(() => {
            updateStats(allStudents);
            applyFilters();
        });
}

// Update Total, Present, and Absent cards
function updateStats(list) {
    const total = list.length;
    const present = list.filter(s => (s.attendance || "Present") === "Present").length;
    const absent = list.filter(s => s.attendance === "Absent").length;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;
}

// Filter by name and department, then sort results
function applyFilters() {
    const query = (document.getElementById("searchInput").value || "").toLowerCase().trim();
    const dept = document.getElementById("deptFilter").value;
    const sortBy = document.getElementById("sortSelect").value;

    let filtered = allStudents.filter(student => {
        const matchesName = (student.name || "").toLowerCase().includes(query);
        const matchesDept = dept === "all" || student.department === dept;
        return matchesName && matchesDept;
    });

    filtered.sort((a, b) => {
        if (sortBy === "grade") {
            return String(b.grade || "").localeCompare(String(a.grade || ""));
        }
        if (sortBy === "department") {
            return String(a.department || "").localeCompare(String(b.department || ""));
        }
        return String(a.name || "").localeCompare(String(b.name || ""));
    });

    renderTable(filtered);
}

// Render table rows including student grade / result
function renderTable(list) {
    const tbody = document.getElementById("studentsTableBody");
    tbody.innerHTML = "";

    list.forEach(student => {
        const photoHtml = student.photo
            ? `<img src="${student.photo}" alt="${student.name}" class="student-thumb">`
            : "&#128100;";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${photoHtml}</td>
            <td>${student.name || ""}</td>
            <td>${student.department || ""}</td>
            <td>${student.course || ""}</td>
            <td class="grade-cell">${student.grade || "N/A"}</td>
            <td>${student.attendance || "Present"}</td>
            <td>View</td>
            <td><button type="button" class="btn-outline" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById("paginationInfo").textContent = "Page 1 of 1";
}

// Submit new student record including grade to api.php
function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("studentDept").value;
    const course = document.getElementById("studentCourse").value.trim();
    const grade = document.getElementById("studentGrade").value.trim();
    const attendance = document.getElementById("studentAttendance").value;
    const photoInput = document.getElementById("studentPhoto");

    if (!name || !course) {
        alert("Please enter student name and course.");
        return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("department", department);
    formData.append("course", course);
    formData.append("grade", grade || "N/A");
    formData.append("attendance", attendance);
    if (photoInput.files && photoInput.files[0]) {
        formData.append("photo", photoInput.files[0]);
    }

    fetch("api.php", {
        method: "POST",
        body: formData
    })
        .then(res => res.json())
        .then(result => {
            if (result.success) {
                closeAddModal();
                document.getElementById("studentName").value = "";
                document.getElementById("studentCourse").value = "";
                document.getElementById("studentGrade").value = "";
                photoInput.value = "";
                loadStudents();
            } else {
                alert(result.error || "Could not save student.");
            }
        })
        .catch(() => alert("Run via PHP server (e.g. localhost) to save to database."));
}

// Delete student by ID
function deleteStudent(id) {
    fetch(`api.php?id=${id}`, { method: "DELETE" })
        .then(res => res.json())
        .then(result => {
            if (result.success) {
                loadStudents();
            }
        });
}

// Toggle dark theme
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Print dashboard view
function printPage() {
    window.print();
}

// Export table data to CSV/Excel
function exportExcel() {
    let csv = "Name,Department,Course,Grade,Attendance\n";
    allStudents.forEach(s => {
        csv += `"${s.name || ""}","${s.department || ""}","${s.course || ""}","${s.grade || ""}","${s.attendance || ""}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students_report.csv";
    a.click();
    URL.revokeObjectURL(url);
}

// Trigger print dialog for saving as PDF
function exportPDF() {
    window.print();
}

// Toggle calculator visibility and basic operations
function toggleCalculator() {
    document.getElementById("calculatorBox").classList.toggle("open");
}

function calcPress(val) {
    document.getElementById("calcDisplay").value += val;
}

function calcClear() {
    document.getElementById("calcDisplay").value = "";
}

function calcCalculate() {
    const display = document.getElementById("calcDisplay");
    try {
        display.value = Function(`"use strict"; return (${display.value})`)();
    } catch {
        display.value = "Error";
    }
}