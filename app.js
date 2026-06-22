import { getStudentsAPI, addStudentAPI, deleteStudentAPI} from "./api.js";

//Fields
let localStudents = [];

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

//=====================
// Arrow functions 
//=====================

// To render students in the table grids
const renderStudents = (dataArray) => {
    studentTableBody.innerHTML = ""; // This will clear existing table rows, para maprevent din and duplication

if (!dataArray || dataArray.length === 0) {
    studentTableBody.innerHTML = "<tr><td colspan='4' style='text-align: center;'>No students found.</td></tr>";
    return;
}

dataArray.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>
            <td>${student.email}</td>
            <td>
                <button class="deleteStudent" data-id="${student.id}">Delete</button>
            </td>
        `;
        const deleteButton = row.querySelector("button");
        deleteButton.addEventListener("click", () => {
            deleteStudentAPI(student.id);
            localStudents = getStudentsAPI();
            renderStudents(localStudents);
        });
        studentTableBody.appendChild(row);
    });

// Add Event Listener for form submission
studentForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    const firstNameInput = document.getElementById("firstName").value.trim();
    const lastNameInput = document.getElementById("lastName").value.trim();
    });
};

// Add Event Listener for form submission
studentForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    const firstNameInput = document.getElementById("firstName").value.trim();
    const lastNameInput = document.getElementById("lastName").value.trim();
    const emailInput = document.getElementById("email").value.trim();

    if (!firstNameInput || !lastNameInput || !emailInput) {
        alert("Please fill out in all input fields!");
        return;
    }

    const StudentData = {
        firstName: firstNameInput,
        lastName: lastNameInput,
        email: emailInput
    };

    addStudentAPI(StudentData);

    localStudents = getStudentsAPI();
    renderStudents(localStudents);

    studentForm.reset(); // Clear the form after submission
});

// Initial render of students when the page loads
const initApp = () => {
    localStudents = getStudentsAPI();
    if (!localStudents || localStudents.length === 0) {
        studentTableBody.innerHTML = "<tr><td colspan='4' style='text-align: center;'>No students found.</td></tr>";
        return;
    }
    renderStudents(localStudents);
};

initApp();
