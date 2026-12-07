
// LOAD DOCTOR CONSULTATIONS
let consultations = JSON.parse(localStorage.getItem("consultations")) || [];

// LOAD DISPENSING RECORDS
let dispensedPrescriptions =
    JSON.parse(localStorage.getItem("dispensedPrescriptions")) || [];

const prescriptionTableBody =
    document.getElementById("prescriptionTableBody");

const dispenseForm =
    document.getElementById("dispenseForm");

const searchPrescription =
    document.getElementById("searchPrescription");

let selectedConsultation = null;


// SAVE DISPENSING RECORDS
function saveDispensingRecords() {
    localStorage.setItem(
        "dispensedPrescriptions",
        JSON.stringify(dispensedPrescriptions)
    );
}


// CHECK DISPENSING STATUS
function isDispensed(consultationId) {
    return dispensedPrescriptions.some(
        record => record.consultationId === consultationId
    );
}


// UPDATE DASHBOARD COUNTS
function updateDashboard() {

    const prescriptions = consultations.filter(
        consultation =>
            consultation.prescription &&
            consultation.prescription.trim() !== ""
    );

    const dispensed = prescriptions.filter(
        consultation => isDispensed(consultation.id)
    );

    const pending = prescriptions.length - dispensed.length;

    document.getElementById("totalPrescriptions").textContent =
        prescriptions.length;

    document.getElementById("pendingPrescriptions").textContent =
        pending;

    document.getElementById("dispensedPrescriptions").textContent =
        dispensed.length;
}


// DISPLAY PRESCRIPTIONS
function displayPrescriptions(prescriptionList) {

    prescriptionTableBody.innerHTML = "";

    const validPrescriptions = prescriptionList.filter(
        consultation =>
            consultation.prescription &&
            consultation.prescription.trim() !== ""
    );

    document.getElementById("noPrescriptions").style.display =
        validPrescriptions.length === 0 ? "block" : "none";

    validPrescriptions.forEach(consultation => {

        const row = document.createElement("tr");

        const values = [
            consultation.patientId,
            consultation.patientName,
            consultation.doctor,
            consultation.prescription,
            new Date(consultation.date).toLocaleDateString()
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");
            cell.textContent = value || "-";

            // Keep long prescription text readable
            if (index === 3) {
                cell.style.maxWidth = "250px";
                cell.style.whiteSpace = "pre-wrap";
                cell.style.overflowWrap = "anywhere";
            }

            row.appendChild(cell);
        });


        // STATUS
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        const completed = isDispensed(consultation.id);

        if (completed) {
            statusBadge.textContent = "Medicine Given";
            statusBadge.className = "status-dispensed";
        } else {
            statusBadge.textContent = "Pending";
            statusBadge.className = "status-pending";
        }

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);


        // ACTION BUTTON
        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.type = "button";
        button.className = "btn dispense-btn";

        if (completed) {

            button.textContent = "Medicine Given";
            button.disabled = true;

        } else {

            button.textContent = "Dispense Medicine";

            button.addEventListener("click", function() {
                openDispenseModal(consultation);
            });
        }

        actionCell.appendChild(button);
        row.appendChild(actionCell);

        prescriptionTableBody.appendChild(row);

    });
}


// SEARCH PRESCRIPTIONS
searchPrescription.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase().trim();

    const filtered = consultations.filter(consultation => {

        const hasPrescription =
            consultation.prescription &&
            consultation.prescription.trim() !== "";

        const matches =
            (consultation.patientName || "")
                .toLowerCase().includes(searchValue) ||
            (consultation.patientId || "")
                .toLowerCase().includes(searchValue);

        return hasPrescription && matches;
    });

    displayPrescriptions(filtered);
});


// OPEN DISPENSING MODAL
function openDispenseModal(consultation) {

    if (isDispensed(consultation.id)) {
        alert("Medicines have already been dispensed for this prescription.");
        return;
    }

    selectedConsultation = consultation;

    document.getElementById("selectedConsultationId").value =
        consultation.id;

    document.getElementById("dispensePatientName").textContent =
        "Patient Name: " + consultation.patientName;

    document.getElementById("dispensePatientId").textContent =
        "Patient ID: " + consultation.patientId;

    document.getElementById("dispenseDoctor").textContent =
        "Doctor: " + (consultation.doctor || "Doctor");

    document.getElementById("doctorPrescription").textContent =
        consultation.prescription;

    dispenseForm.reset();

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("dispenseModal")
    ).show();
}


// SAVE DISPENSING DETAILS
dispenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!selectedConsultation) {
        alert("Please select a prescription.");
        return;
    }

    if (isDispensed(selectedConsultation.id)) {
        alert("This prescription has already been dispensed.");
        return;
    }

    const medicines = document
        .getElementById("medicinesGiven")
        .value.trim();

    const quantity = document
        .getElementById("medicineQuantity")
        .value.trim();


    if (!medicines || !quantity) {
        alert("Please enter the medicines and quantity supplied.");
        return;
    }

    const dispensingRecord = {

        id: "DISP" + Date.now(),

        consultationId: selectedConsultation.id,

        patientId: selectedConsultation.patientId,

        patientName: selectedConsultation.patientName,

        doctor: selectedConsultation.doctor,

        prescribedMedicines: selectedConsultation.prescription,

        medicinesGiven: medicines,

        quantity: quantity,

        dispensedBy:
            sessionStorage.getItem("username") || "Pharmacist",

        dispensedAt: new Date().toISOString(),

        status: "Medicine Given"
    };

    dispensedPrescriptions.push(dispensingRecord);

    saveDispensingRecords();

    updateDashboard();
    displayPrescriptions(consultations);

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("dispenseModal")
    ).hide();

    dispenseForm.reset();
    selectedConsultation = null;

    alert("Medicines dispensed successfully!");

});


// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", function() {

    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");

    window.location.href = "login.html";

});


// INITIAL LOAD
displayPrescriptions(consultations);
updateDashboard();

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});