function showMessage() {
  alert("Welcome to my professional website!");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}
function changeText() {
  document.getElementById("message").innerHTML =
    "Stay consistent. Success will follow!";
}
function submitForm() {
  document.getElementById("formMessage").innerHTML =
    "Message sent successfully!";
  return false;
}