
// LOAD LAB TESTS
let labTests = JSON.parse(localStorage.getItem("labTests")) || [];

const testTableBody = document.getElementById("testTableBody");
const resultForm = document.getElementById("resultForm");

let selectedTest = null;

// SAVE LAB TESTS
function saveLabTests() {
    localStorage.setItem("labTests", JSON.stringify(labTests));
}

// UPDATE DASHBOARD COUNTS
function updateDashboard() {
    const pending = labTests.filter(test => test.status === "Pending").length;
    const completed = labTests.filter(test => test.status === "Completed").length;

    document.getElementById("totalTests").textContent = labTests.length;
    document.getElementById("pendingTests").textContent = pending;
    document.getElementById("completedTests").textContent = completed;
}

// DISPLAY LAB TESTS
function displayTests() {
    testTableBody.innerHTML = "";

    document.getElementById("noTests").style.display =
        labTests.length === 0 ? "block" : "none";

    labTests.forEach(test => {
        const row = document.createElement("tr");

        const values = [
            test.id,
            test.patientId,
            test.patientName,
            test.testName
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        // STATUS
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        if (test.status === "Completed") {
            statusBadge.textContent = "Test Done";
            statusBadge.className = "status-completed";
        } else {
            statusBadge.textContent = "Pending";
            statusBadge.className = "status-pending";
        }

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // ACTION
        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.type = "button";
        button.className = "btn result-btn";

        if (test.status === "Completed") {
            button.textContent = "Test Done";
            button.disabled = true;
        } else {
            button.textContent = "Enter Result";

            button.addEventListener("click", function() {
                openResultModal(test);
            });
        }

        actionCell.appendChild(button);
        row.appendChild(actionCell);

        testTableBody.appendChild(row);
    });
}

// OPEN RESULT MODAL
function openResultModal(test) {
    selectedTest = test;

    document.getElementById("selectedTestId").value = test.id;
    document.getElementById("resultPatientName").textContent =
        "Patient Name: " + test.patientName;

    document.getElementById("resultPatientId").textContent =
        "Patient ID: " + test.patientId;

    document.getElementById("resultTestName").textContent =
        "Test Name: " + test.testName;

    resultForm.reset();

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("resultModal")
    ).show();
}

// SAVE TEST RESULT
resultForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!selectedTest) {
        alert("Please select a laboratory test.");
        return;
    }

    // CHECK WHETHER ALREADY COMPLETED
    const testToUpdate = labTests.find(
        test => test.id === selectedTest.id
    );

    if (!testToUpdate || testToUpdate.status === "Completed") {
        alert("This test has already been completed.");
        return;
    }

    const result = document.getElementById("testResult").value.trim();
    const remarks = document.getElementById("testRemarks").value.trim();

    if (!result) {
        alert("Please enter the test result.");
        return;
    }

    testToUpdate.result = result;
    testToUpdate.remarks = remarks;
    testToUpdate.status = "Completed";
    testToUpdate.completedAt = new Date().toISOString();
    testToUpdate.completedBy =
        sessionStorage.getItem("username") || "Lab Technician";

    saveLabTests();

    updateDashboard();
    displayTests();

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("resultModal")
    ).hide();

    resultForm.reset();
    selectedTest = null;

    alert("Test result saved successfully!");
});

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});

// INITIAL LOAD
displayTests();
updateDashboard();

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});
