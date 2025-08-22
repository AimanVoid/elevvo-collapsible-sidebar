// const sidebar = document.getElementById("sidebar");
// const toggleBtn = document.getElementById("toggle-btn");

// toggleBtn.addEventListener("click", () => {
//   sidebar.classList.toggle("open");
// });



const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");
const toggleIcon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");

  // Rotate the icon
  if (sidebar.classList.contains("open")) {
    toggleIcon.classList.remove("fa-chevron-right");
    toggleIcon.classList.add("fa-chevron-left");
  } else {
    toggleIcon.classList.remove("fa-chevron-left");
    toggleIcon.classList.add("fa-chevron-right");
  }
});
