const form = document.getElementById('bookingForm');
const confirmation = document.getElementById('confirmation');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('patientName').value;
    const email = document.getElementById('email').value;
    const doctor = document.getElementById('doctor').value;
    const date = document.getElementById('date').value;

    confirmation.style.display = 'block';
    confirmation.textContent = `تم تسجيل طلب الحجز بنجاح للمريض ${name} (${email}) مع ${doctor} بتاريخ ${date}.`;
    form.reset();
  });
}
