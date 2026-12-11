const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];


// (b) Array Methods Implementation

function displayData() {

    const selectedDepartment =
        document.getElementById("department").value;

    const selectedCourse =
        document.getElementById("course").value;

    // 1. filter() - Students belonging to selected department

    const filteredStudents = enrollments.filter(
        student => student.department === selectedDepartment
    );

    // 2. map() - Display student names enrolled in selected course

    const courseStudents = enrollments
        .filter(student => student.courseName === selectedCourse)
        .map(student => student.studentName);

    // 3. reduce() - Count enrolled students in selected course

    const totalEnrolled = enrollments.reduce(
        (count, student) => {
            if (
                student.courseName === selectedCourse &&
                student.status === "Enrolled"
            ) {
                return count + 1;
            }
            return count;
        },
        0
    );

    // (c) Dynamic Output Display

    let output = `
        <h2>Enrollment Details</h2>

        <p><b>Selected Department:</b>
        ${selectedDepartment}</p>

        <p><b>Students:</b>
        ${filteredStudents.map(s => s.studentName).join(", ")}</p>

        <p><b>${selectedCourse} Students:</b>
        ${courseStudents.join(", ") || "None"}</p>

        <p><b>Total Enrolled in ${selectedCourse}:</b>
        ${totalEnrolled}</p>
    `;

    document.getElementById("output").innerHTML = output;
}

// Display initial data
displayData();