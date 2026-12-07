
// Load patients and appointments from localStorage
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

const patientForm = document.getElementById("patientForm");
const appointmentForm = document.getElementById("appointmentForm");
const appointmentPatient = document.getElementById("appointmentPatient");

// Generate IDs
function generatePatientId() {
    return "PAT" + Date.now();
}

function generateAppointmentId() {
    return "APT" + Date.now();
}

// Save data
function savePatients() {
    localStorage.setItem("patients", JSON.stringify(patients));
}

function saveAppointments() {
    localStorage.setItem("appointments", JSON.stringify(appointments));
}

// Update dashboard counts
function updateDashboard() {
    document.getElementById("totalPatients").textContent = patients.length;
    document.getElementById("totalAppointments").textContent = appointments.length;

    const now = new Date();
    const today =
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const todayCount = appointments.filter(a => a.date === today).length;

    document.getElementById("todayAppointments").textContent = todayCount;
}

// Load patients into appointment dropdown
function loadPatients() {
    appointmentPatient.innerHTML = '<option value="">Select Patient</option>';

    patients.forEach(patient => {
        const option = document.createElement("option");
        option.value = patient.id;
        option.textContent = `${patient.id} - ${patient.name}`;
        appointmentPatient.appendChild(option);
    });
}

// Register patient
if (patientForm) {
    patientForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const patient = {
            id: generatePatientId(),
            name: document.getElementById("patientName").value.trim(),
            dob: document.getElementById("patientDob").value,
            gender: document.getElementById("patientGender").value,
            phone: document.getElementById("patientPhone").value.trim(),
            email: document.getElementById("patientEmail").value.trim(),
            blood: document.getElementById("patientBlood").value,
            address: document.getElementById("patientAddress").value.trim()
        };

        const duplicatePhone = patients.some(
            existing => existing.phone === patient.phone
        );

        if (duplicatePhone) {
            alert("A patient with this phone number already exists.");
            return;
        }

        patients.push(patient);
        savePatients();
        updateDashboard();
        loadPatients();

        patientForm.reset();

        const modal = document.getElementById("addPatientModal");
        bootstrap.Modal.getOrCreateInstance(modal).hide();

        alert("Patient registered successfully!");
    });
}

// Book appointment
if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const patientId = appointmentPatient.value;
        const selectedPatient = patients.find(p => p.id === patientId);

        if (!selectedPatient) {
            alert("Please select a valid patient.");
            return;
        }

        const appointment = {
            id: generateAppointmentId(),
            patientId: selectedPatient.id,
            patientName: selectedPatient.name,
            doctor: document.getElementById("appointmentDoctor").value,
            date: document.getElementById("appointmentDate").value,
            time: document.getElementById("appointmentTime").value,
            reason: document.getElementById("appointmentReason").value.trim(),
            status: "Scheduled"
        };

        const slotTaken = appointments.some(a =>
            a.doctor === appointment.doctor &&
            a.date === appointment.date &&
            a.time === appointment.time &&
            a.status !== "Cancelled"
        );

        if (slotTaken) {
            alert("This doctor already has an appointment at that time.");
            return;
        }

        appointments.push(appointment);
        saveAppointments();
        updateDashboard();

        appointmentForm.reset();

        const modal = document.getElementById("appointmentModal");
        bootstrap.Modal.getOrCreateInstance(modal).hide();

        alert("Appointment booked successfully!");
    });
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("role");
        window.location.href = "login.html";
    });
}

// Initial load
loadPatients();
updateDashboard();

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    window.location.href = "login.html";
});