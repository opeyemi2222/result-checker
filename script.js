const students = [
  {
    reg: "001",
    name: "John Doe",
    class: "JSS2",
    school: "EduBoost College",
    passport: "Tue Mar 03 03-51-13.bmp",
    subjects: {
      Mathematics: 80,
      English: 75,
      Business: 70,
      Science: 85,
    },
  },
  {
    reg: "002",
    name: "Mary Jane",
    class: "JSS2",
    school: "EduBoost College",
    passport: "Tue Mar 03 03-51-13.bmp",
    subjects: {
      Mathematics: 90,
      English: 88,
      Business: 76,
      Science: 92,
    },
  },
  {
    reg: "003",
    name: "Alice Smith",
    class: "JSS2",
    school: "EduBoost College",
    passport: "Tue Mar 03 03-51-13.bmp",
    subjects: {
      Mathematics: 70,
      English: 98,
      Business: 56,
      Science: 22,
    },
  },
];

// WAEC grade system
function getGrade(score) {
  if (score >= 75) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  if (score >= 45) return "D";
  if (score >= 40) return "E";
  return "F";
}

// get reg number from URL
const params = new URLSearchParams(window.location.search);
const reg = params.get("reg");

const resultBox = document.getElementById("resultBox");

if (!reg) {
  resultBox.innerHTML = `<div class="alert alert-danger text-center">No Registration Number Provided</div>`;
} else {
  const student = students.find((s) => s.reg === reg);

  if (!student) {
    resultBox.innerHTML = `<div class="alert alert-danger text-center">Result Not Found</div>`;
  } else {
    let rows = "";
    let total = 0;
    let count = 0;

    for (let subject in student.subjects) {
      let score = student.subjects[subject];
      let grade = getGrade(score);

      total += score;
      count++;

      rows += `
        <tr>
          <td>${subject}</td>
          <td>${score}</td>
          <td>${grade}</td>
        </tr>
      `;
    }

    let avg = (total / count).toFixed(2);
    let status = avg >= 50 ? "PASS" : "FAIL";

    resultBox.innerHTML = `
      <div class="result-card">

        <div class="header">
          <img src="download 2.png" width="50">
          <h4>${student.school}</h4>
          <p>STUDENT RESULT SHEET</p>
        </div>

        <div class="text-center mb-3">
          <img src="${student.passport}" width="90" style="border-radius:5px;">
        </div>

        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Reg No:</strong> ${student.reg}</p>
        <p><strong>Class:</strong> ${student.class}</p>

        <table class="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Score</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>

        <h5>Total: ${total}</h5>
        <h5>Average: ${avg}</h5>
        <h5>Status: ${status}</h5>

        <button onclick="window.print()" class="btn btn-success w-100 mt-3">
          Print Result
        </button>

      </div>
    `;
  }
}
