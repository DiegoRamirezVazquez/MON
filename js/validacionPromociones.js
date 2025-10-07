$(document).ready(function() {

  $('.formulario form').on('submit', function(e) {
    let nombre = $('input[name="nombreUsuario"]').val().trim();
    let email = $('input[name="email"]').val().trim();
    let producto = $('#producto').val();
    let materiales = $('input[name="material"]:checked').length;
    let notificaciones = $('input[name="notificaciones"]:checked').length;

    if (nombre === '') {
      alert('Por favor ingresa tu nombre.');
      $('input[name="nombreUsuario"]').focus();
      e.preventDefault();
      return false;
    }
    if (email === '' || !email.match(/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/)) {
      alert('Por favor ingresa un correo electrónico válido.');
      $('input[name="email"]').focus();
      e.preventDefault();
      return false;
    }
    if (producto === 'Seleccion') {
      alert('Por favor selecciona un producto.');
      $('#producto').focus();
      e.preventDefault();
      return false;
    }
    if (materiales === 0) {
      alert('Selecciona al menos un material preferido.');
      $('input[name="material"]').focus();
      e.preventDefault();
      return false;
    }
    if (notificaciones === 0) {
      alert('Permite recibir notificaciones.');
      $('input[name="notificaciones"]').focus();
      e.preventDefault();
      return false;
    }
  });
});