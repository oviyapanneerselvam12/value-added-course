
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

function saveData() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function displayStudents(data = students) {
    studentList.innerHTML = "";

    document.getElementById("totalStudents").textContent =
        students.length;

    data.forEach((student) => {
        const index = students.indexOf(student);

        const row = document.createElement("tr");

        [
            student.roll,
            student.name,
            student.email,
            student.department,
            student.year
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteStudent(index);

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value,
        year: document.getElementById("year").value
    };

    const editIndex = document.getElementById("editIndex").value;

    const duplicate = students.some((s, i) =>
        s.roll.toLowerCase() === student.roll.toLowerCase() &&
        i !== Number(editIndex)
    );

    if (duplicate) {
        alert("Roll number already exists!");
        return;
    }

    if (editIndex !== "") {
        students[Number(editIndex)] = student;
        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveData();
    displayStudents();
    form.reset();

    document.getElementById("editIndex").value = "";
    document.getElementById("submitBtn").textContent = "Add Student";
});

function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;
    document.getElementById("year").value = student.year;

    document.getElementById("editIndex").value = index;
    document.getElementById("submitBtn").textContent = "Update Student";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);

        saveData();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value) ||
        student.department.toLowerCase().includes(value)
    );

    displayStudents(filteredStudents);
});

// Display saved student records
displayStudents();
