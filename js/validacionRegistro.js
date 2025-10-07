$(document).ready(function () {
  $('form').on('submit', function (e) {
    e.preventDefault(); 

    let nombre = $('#nombre').val().trim();
    let apellido = $('#apellido').val().trim();
    let email = $('#email').val().trim();
    let password = $('#password').val().trim();

    if (nombre === '') {
      alert('Por favor ingresa tu nombre.');
      $('#nombre').focus();
      return false;
    }

    if (apellido === '') {
      alert('Por favor ingresa tu apellido.');
      $('#apellido').focus();
      return false;
    }

    if (email === '' || !email.match(/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/)) {
      alert('Por favor ingresa un correo electrónico válido.');
      $('#email').focus();
      return false;
    }

    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres.');
      $('#password').focus();
      return false;
    }

  

  });
});
