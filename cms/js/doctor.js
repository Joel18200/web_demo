
// LOAD DATA FROM LOCAL STORAGE
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let consultations = JSON.parse(localStorage.getItem("consultations")) || [];
let labTests = JSON.parse(localStorage.getItem("labTests")) || [];

const patientTableBody = document.getElementById("patientTableBody");
const searchPatient = document.getElementById("searchPatient");
const consultationForm = document.getElementById("consultationForm");

let selectedPatient = null;

// SAVE DATA
function saveConsultations() {
    localStorage.setItem("consultations", JSON.stringify(consultations));
}

function saveLabTests() {
    localStorage.setItem("labTests", JSON.stringify(labTests));
}

// GENERATE ID
function generateId(prefix) {
    return prefix + Date.now() + Math.floor(Math.random() * 1000);
}

// UPDATE DASHBOARD
function updateDashboard() {
    document.getElementById("totalPatients").textContent = patients.length;
    document.getElementById("totalConsultations").textContent = consultations.length;
}

// DISPLAY PATIENTS
function displayPatients(patientList) {
    patientTableBody.innerHTML = "";

    document.getElementById("noPatients").style.display =
        patientList.length === 0 ? "block" : "none";

    patientList.forEach(patient => {
        const row = document.createElement("tr");

        const values = [
            patient.id,
            patient.name,
            patient.phone,
            patient.gender
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

const alreadyConsulted = consultations.some(
    consultation => consultation.patientId === patient.id
);

button.textContent = alreadyConsulted ? "Consulted" : "Consult Patient";
button.className = "btn consult-btn";
button.type = "button";

if (alreadyConsulted) {
    button.disabled = true;
    button.classList.add("consulted-btn");
} else {
    button.addEventListener("click", () => {
        openConsultation(patient);
    });
}
        actionCell.appendChild(button);
        row.appendChild(actionCell);

        patientTableBody.appendChild(row);
    });
}

// SEARCH PATIENTS
searchPatient.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase().trim();

    const filteredPatients = patients.filter(patient =>
        (patient.name || "").toLowerCase().includes(searchValue) ||
        (patient.id || "").toLowerCase().includes(searchValue)
    );

    displayPatients(filteredPatients);
});

// OPEN CONSULTATION FORM
function openConsultation(patient) {
    selectedPatient = patient;

    document.getElementById("consultPatientName").textContent =
        "Name: " + patient.name;

    document.getElementById("consultPatientId").textContent =
        "Patient ID: " + patient.id;

    document.getElementById("consultPatientIdValue").value = patient.id;

    consultationForm.reset();

    document.getElementById("otherTestContainer").hidden = true;

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("consultationModal")
    ).show();
}

// SHOW OTHER TEST INPUT
document.getElementById("labTest").addEventListener("change", function() {
    const otherContainer = document.getElementById("otherTestContainer");

    otherContainer.hidden = this.value !== "Other";

    document.getElementById("otherLabTest").required =
        this.value === "Other";
});

// SAVE CONSULTATION
consultationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!selectedPatient) {
        alert("Please select a patient.");
        return;
    }

    const consultation = {
        id: generateId("CON"),
        patientId: selectedPatient.id,
        patientName: selectedPatient.name,
        symptoms: document.getElementById("symptoms").value.trim(),
        diagnosis: document.getElementById("diagnosis").value.trim(),
        prescription: document.getElementById("prescription").value.trim(),
        treatmentNotes: document.getElementById("treatmentNotes").value.trim(),
        date: new Date().toISOString(),
        doctor: sessionStorage.getItem("username") || "Doctor"
    };

    // OPTIONAL LAB TEST REQUEST
    const selectedTest = document.getElementById("labTest").value;

    if (selectedTest) {
        let testName = selectedTest;

        if (selectedTest === "Other") {
            testName = document.getElementById("otherLabTest").value.trim();

            if (!testName) {
                alert("Please specify the laboratory test.");
                return;
            }
        }

        const labRequest = {
            id: generateId("LAB"),
            patientId: selectedPatient.id,
            patientName: selectedPatient.name,
            testName: testName,
            consultationId: consultation.id,
            requestedBy: consultation.doctor,
            requestedAt: new Date().toISOString(),
            status: "Pending"
        };

        labTests.push(labRequest);
        saveLabTests();
    }

    consultations.push(consultation);
    saveConsultations();

    updateDashboard();

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("consultationModal")
    ).hide();

    consultationForm.reset();

    alert("Consultation saved successfully!");
});

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});

// INITIAL LOAD
displayPatients(patients);
updateDashboard();

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});
