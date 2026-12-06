// Shows a small "ALL CAUGHT UP!" message when the "Next" button on the
// newest post is clicked. Used only by pages that have data-caught-up.
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-caught-up]');
  if (!el) return;
  e.preventDefault();

  var toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = 'ALL CAUGHT UP!';
    document.body.appendChild(toast);
  }

  toast.classList.add('show');
  clearTimeout(toast._hide);
  toast._hide = setTimeout(function () {
    toast.classList.remove('show');
  }, 2200);
});
