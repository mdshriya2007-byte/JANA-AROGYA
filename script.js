const doctors = [
    { name: "Dr. Sharma", hospital: "City Government Hospital", specialization: "Cardiology", timing: "10AM - 2PM" },
    { name: "Dr. Mehta", hospital: "District Hospital", specialization: "Orthopedic", timing: "11AM - 3PM" },
    { name: "Dr. Rao", hospital: "General Hospital", specialization: "Pediatrics", timing: "9AM - 1PM" },
    { name: "Dr. Anil Kumar", hospital: "Victoria Hospital", specialization: "Cardiologist", timing: "9AM - 1PM"},
    { name: "Dr. Suresh", hospital: "Victoria Hospital", specialization: "Orthopedics", timing: "11AM - 4PM" },
    { name: "Dr. Ramesh", hospital: "Victoria Hospital", specialization: "Orthopedics", timing: "11AM - 3PM"},
    { name: "Dr. Vimala Patail", hospital: "KC General Hospital", specialization: "Gynecologist", timing: "3:30PM - 9:30PM"},
    { name: "Dr. Anitha", hospital: "Victoria Hospital", specialization: "Gynecologist", timing: "10AM - 2PM"},
    { name: "Dr. Anitha", hospital: "Browing Hospital", specialization: "Pediatrics", timing: "9AM - 1PM"},
    { name: "Dr. Kumar", hospital: "Victoria Hospital", specialization: "Medicine", timing: "9AM - 1PM"},
    { name: "Dr. Sunitha Rao", hospital: "Browing Hospital", specialization: "Pediatrics", timing: "10AM - 2PM"},
    { name: "Dr. Mallikarjunaya", hospital: "KC General Hospital", specialization: "Pediatrics", timing: "3:30PM - 9:30PM"},
    { name: "Dr. Nikil", hospital: "Primary Health Care Center,Konanakunte", specialization: "General Physician", timing: "9:30AM - 4PM"},
    { name: "Dr. Kamala Bhala", hospital: "Primary Health Care Center,Konanakunte", specialization: "General Physician", timing: "5PM - 7PM"}
];
function searchDoctors() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const container = document.getElementById("doctorsList");
    container.innerHTML = "";
    const filtered = doctors.filter(d =>
        d.name.toLowerCase().includes(input) ||
        d.hospital.toLowerCase().includes(input) ||
        d.specialization.toLowerCase().includes(input)
    );
    if (filtered.length === 0) {
        container.innerHTML = "<p>No doctors found</p>";
        return;
    }
    filtered.forEach(doc => {
        container.innerHTML += `
        <div class="doctor-card">
            <h3>${doc.name}</h3>
            <p><b>Hospital:</b> ${doc.hospital}</p>
            <p><b>Specialization:</b> ${doc.specialization}</p>
            <p><b>Timing:</b> ${doc.timing}</p>
        </div>`;
    });
}