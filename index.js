const darkmode = document.getElementById('DarkModeToggle');

darkmode.addEventListener('change', function() {
    document.body.classList.toggle('dark', darkmode.checked);
});