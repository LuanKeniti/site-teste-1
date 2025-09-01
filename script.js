
(function () {
  const form = document.querySelector('.needs-validation');
  const status = document.getElementById('status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
    } else {
      status.classList.remove('d-none');
      setTimeout(() => status.classList.add('d-none'), 2500);
      form.reset();
    }
    form.classList.add('was-validated');
  }, false);
})();
