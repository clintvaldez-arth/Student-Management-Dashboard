
//Fields
let mockStudentDb = [
    {
        id: 123456789,
        firstName: "Eren",
        lastName: "Yeager",
        email: "eren.yeager@example.com"
    },
    {
        id: 223456789,
        firstName: "Mikasa",
        lastName: "Ackerman",
        email: "mikasa.ackerman@example.com"
    },
    { 
        firstName: "Armin", 
        lastName: "Arlert", 
        email: "armin.arlert@example.com" 
    }
];

//Functions

//GET request
export function getStudentsAPI() {
    return mockStudentDb;
}

//POST request
export function addStudentAPI(newStudentData) {
    const savedStudent = {
        id: Date.now(),
        firstName: newStudentData.firstName,
        lastName: newStudentData.lastName,
        email: newStudentData.email
    };
    mockStudentDb.push(savedStudent);
    console.log("Returned saved Object :", savedStudent);
}

//DELETE request(experimenting with deleteStudentAPI function)
export function deleteStudentAPI(id) {
    const index = mockStudentDb.findIndex(student => student.id === id);
    if (index !== -1) {
        mockStudentDb.splice(index, 1);
    }
}

console.log("Initial DB State:", getStudentsAPI());

// addStudentAPI(
//     { 
//         firstName: "Armin", 
//         lastName: "Arlert", 
//         email: "armin.arlert@example.com" 
//     }
// );

console.log("Updated DB State:", getStudentsAPI());