const doctors = [
    { name: "Dr. Sharma", hospital: "City Government Hospital", specialization: "Cardiologist", timing: "10AM - 2PM" },
    { name: "Dr. Mehta", hospital: "District Hospital", specialization: "Orthopedic", timing: "11AM - 3PM" },
    { name: "Dr. Rao", hospital: "General Hospital", specialization: "Pediatrician", timing: "9AM - 1PM" },
    { name: "Dr. Anil Kumar", hospital: "Victoria Hospital", specialization: "Cardiologist", timing: "9AM - 1PM"},
    { name: "Dr. Suresh", hospital: "Victoria Hospital", specialization: "Orthopedics", timing: "11AM - 4PM" },
    { name: "Dr. Ramesh", hospital: "Victoria Hospital", specialization: "Orthopedics", timing: "11AM - 3PM"},
    { name: "Dr. Vimala Patail", hospital: "KC General Hospital", specialization: "Gynecologist", timing: "3:30PM - 9:30PM"},
    { name: "Dr. Anitha", hospital: "Victoria Hospital", specialization: "Gynecologist", timing: "10AM - 2PM"},
    { name: "Dr. Anitha", hospital: "Bowring Hospital", specialization: "Pediatrics", timing: "9AM - 1PM"},
    { name: "Dr. Kumar", hospital: "Victoria Hospital", specialization: "Medicine", timing: "9AM - 1PM"},
    { name: "Dr. Sunitha Rao", hospital: "Browing Hospital", specialization: "Pediatrics", timing: "10AM - 2PM"},
    { name: "Dr. Mallikarjunaya", hospital: "KC General Hospital", specialization: "Pediatrics", timing: "3:30PM - 9:30PM"},
    { name: "Dr. Nikil", hospital: "Primary Health Care Center,Konanakunte", specialization: "General Physician", timing: "9:30AM - 4PM"},
    { name: "Dr. Kamala Bhala", hospital: "Primary Health Care Center,Konanakunte", specialization: "General Physician", timing: "5PM - 7PM"}
];
function loadDoctors() {
    const container = document.getElementById("doctorsList");
    container.innerHTML = "";

    doctors.forEach(doc => {
        const card = `
            <div class="doctor-card">
                <h3>${doc.name}</h3>
                <p><strong>Hospital:</strong> ${doc.hospital}</p>
                <p><strong>Specialization:</strong> ${doc.specialization}</p>
                <p><strong>Timing:</strong> ${doc.timing}</p>
            </div>
        `;
        container.innerHTML += card;
    });
}
loadDoctors();