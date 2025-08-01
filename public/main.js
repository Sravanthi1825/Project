document.addEventListener('DOMContentLoaded', () => {
  const student = JSON.parse(localStorage.getItem('loggedInStudent'));
  const tutor = JSON.parse(localStorage.getItem('loggedInTutor'));

  if (student) {
    document.getElementById('studentName').textContent = student.name;
    document.getElementById('studentEmail').textContent = student.email;
    document.getElementById('studentCourse').textContent = student.course;
    document.getElementById('studentYear').textContent = student.year;
  }

  if (tutor) {
    document.getElementById('tutorName').textContent = tutor.name;
    document.getElementById('tutorEmail').textContent = tutor.email;
    document.getElementById('tutorSubject').textContent = tutor.subject;
    document.getElementById('tutorExperience').textContent = tutor.experience;
  }

  // Handle logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.clear();
      window.location.href = '/';
    });
  }
});
