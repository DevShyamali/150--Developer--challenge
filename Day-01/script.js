// 1. Get HTML Elements

const marksForm = document.getElementById("marksForm");
const resultSection = document.getElementById("result");

const studentNameInput = document.getElementById("studentName");

const subjects = [
    { name: "English", id: "english" },
    { name: "Mathematics", id: "maths" },
    { name: "Science", id: "science" },
    { name: "Computer", id: "computer" },
    { name: "Hindi", id: "hindi" }
];

// 2. Display Error Message

function showError(message) {

    resultSection.innerHTML = "";

    const error = document.createElement("p");

    error.className = "result-error";
    error.textContent = message;

    resultSection.appendChild(error);
    resultSection.classList.add("show");
}

// 3. Calculate Student Result

function calculateResult(event) {

    event.preventDefault();

    // Get student name
    const studentName = studentNameInput.value.trim();

    if (studentName === "") {
        showError("Please enter student name.");
        studentNameInput.focus();
        return;
    }

    // Get marks from all subjects
    const marks = [];

    for (let subject of subjects) {

        const input = document.getElementById(subject.id);
        const value = input.value.trim();

        if (value === "") {
            showError("Please enter marks for " + subject.name + ".");
            input.focus();
            return;
        }

        const mark = Number(value);

        if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
            showError(subject.name + " marks must be between 0 and 100.");
            input.focus();
            return;
        }

        marks.push({
            name: subject.name,
            marks: mark
        });
    }

    // 4. Calculate Total Marks

    const totalMarks = marks.reduce(
        (total, subject) => total + subject.marks,
        0
    );

    // 5. Calculate Percentage
    
    const percentage = (totalMarks / 500) * 100;

    // 6. Check Pass or Fail

    const isPassed = marks.every(
        subject => subject.marks >= 33
    );

    const result = isPassed ? "PASS" : "FAIL";

    // 7. Calculate Grade
    
    let grade;

    if (!isPassed) {
        grade = "F";
    }
    else if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // 8. Display Result
    
    resultSection.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Student Result";

    resultSection.appendChild(heading);

    const studentInfo = document.createElement("p");
    studentInfo.textContent = "Student Name: " + studentName;

    resultSection.appendChild(studentInfo);


    // Create result cards
    const resultGrid = document.createElement("div");
    resultGrid.className = "result-grid";

    const resultData = [
        ["Total Marks", totalMarks.toFixed(2) + " / 500"],
        ["Percentage", percentage.toFixed(2) + "%"],
        ["Grade", grade]
    ];

    resultData.forEach(([label, value]) => {

        const item = document.createElement("div");
        item.className = "result-item";

        const span = document.createElement("span");
        span.textContent = label;

        const strong = document.createElement("strong");
        strong.textContent = value;

        item.appendChild(span);
        item.appendChild(strong);

        resultGrid.appendChild(item);
    });

    resultSection.appendChild(resultGrid);


    // Display subject-wise marks
    const subjectHeading = document.createElement("h3");
    subjectHeading.textContent = "Subject-wise Marks";

    resultSection.appendChild(subjectHeading);

    const subjectResult = document.createElement("div");
    subjectResult.className = "subject-result";

    marks.forEach(subject => {

        const row = document.createElement("div");
        row.className = "subject-row";

        const name = document.createElement("span");
        name.textContent = subject.name;

        const score = document.createElement("strong");
        score.textContent = subject.marks + " / 100";

        row.appendChild(name);
        row.appendChild(score);

        subjectResult.appendChild(row);
    });

    resultSection.appendChild(subjectResult);


    // Display Pass or Fail
    const status = document.createElement("div");

    status.className = isPassed
        ? "result-status pass"
        : "result-status fail";

    status.textContent = "Final Result: " + result;

    resultSection.appendChild(status);

    resultSection.classList.add("show");
}

// 9. Reset Form

marksForm.addEventListener("reset", function () {

    resultSection.innerHTML = "";
    resultSection.classList.remove("show");

});

// 10. Button Event

marksForm.addEventListener("submit", calculateResult);

