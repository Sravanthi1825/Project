function showForm(type) {
  document.getElementById("studentForm").classList.add("hidden");
  document.getElementById("tutorForm").classList.add("hidden");

  if (type === "student") {
    document.getElementById("studentForm").classList.remove("hidden");
  } else {
    document.getElementById("tutorForm").classList.remove("hidden");
  }
}

// Handle student registration
document.addEventListener("DOMContentLoaded", () => {
  const studentForm = document.getElementById("studentRegisterForm");
  const tutorForm = document.getElementById("tutorRegisterForm");

  if (studentForm) {
    studentForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent actual submission
      // You can add validation or store in localStorage here
      window.location.href = "tutors.html"; // Redirect to tutor selection page
    });
  }

  if (tutorForm) {
    tutorForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Tutor registered successfully!"); // or redirect to dashboard later
    });
  }
});
