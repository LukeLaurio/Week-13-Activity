
// SIDEBAR
function openSidebar() {
  document.getElementById("sidebar").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}

// CONTACT MODAL
function openModal() {
  document.getElementById("contactModal").classList.add("active");
}

function closeModal() {
  document.getElementById("contactModal").classList.remove("active");
}

// FORM SUBMIT
function submitForm(e) {
  e.preventDefault();
  alert("Message sent!");
  document.getElementById("contactForm").reset();
  closeModal();
}