$(document).ready(function() {
  $('form').on('submit', function(e) {
    let email = $('#email').val().trim();
    let password = $('#password').val().trim();

    if (email === '' || !email.match(/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/)) {
      alert('Por favor ingresa un correo electrónico válido.');
      $('#email').focus();
      e.preventDefault();
      return false;
    }
    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres.');
      $('#password').focus();
      e.preventDefault();
      return false;
    }
  });
});