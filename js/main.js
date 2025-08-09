 AOS.init();
 $(document).on('ready', function () {
    // initialization of aos
    AOS.init({
      duration: 650,
      once: true
    });
  });
  AOS.init({
  duration: 1200,
})
document.getElementById("registerform").addEventListener("click", function(e) {
  e.preventDefault();

  const Username = document.getElementById("Username").value.trim();
  const email = document.getElementById("Email").value.trim();
  const password = document.getElementById("Password").value.trim();

  if (Username && email && password) {
    window.location.href = "homepage.html";
  } else {
    alert("Iltimos, barcha maydonlarni to'ldiring.");
  }
});