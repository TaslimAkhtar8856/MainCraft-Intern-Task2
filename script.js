// Mobile Navbar Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Contact Form Validation
function validateForm() {
  let name = document.forms["contactForm"]["name"].value.trim();
  let email = document.forms["contactForm"]["email"].value.trim();

  if (name === "" || email === "") {
    alert("Name and Email must be filled out!");
    return false;
  }

  alert("Thank you, " + name + "! Your message has been sent.");
  return true;
}