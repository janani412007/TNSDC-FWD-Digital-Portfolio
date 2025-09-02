document.getElementById('contact-form').addEventListener('submit', function (e) {

  e.preventDefault();

  const name = document.getElementById('name').value.trim();

  const email = document.getElementById('email').value.trim();

  const message = document.getElementById('message').value.trim();

  const status = document.getElementById('form-status');

  if (!name || !email || !message) {

    status.textContent = "Please fill in all fields.";

    status.style.color = "red";

    return;

  }

  // Simulate successful form submission

  status.textContent = "Thank you! Your message has been sent.";

  status.style.color = "green";

  // Reset form

  document.getElementById('contact-form').reset();

});

