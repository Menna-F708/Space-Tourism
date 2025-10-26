let menu = document.getElementById("Hambourg-icon");
let nav = document.getElementById("nav-hambourg");
let home = document.getElementById("hoome");
let Destination = document.getElementById("destenation");
let crew = document.getElementById("crrew");
let technology = document.getElementById("techhh");

// navbar apper
menu.addEventListener("click", () => {
  nav.classList.toggle("apper");
});
// navbar apper

// Function to another page
function simpleTransition(url) {
  setTimeout(() => {
    window.location = url;
  }, 70);
}

home.addEventListener("click", (e) => {
  e.preventDefault();
  simpleTransition("index.html");
});

Destination.addEventListener("click", (e) => {
  e.preventDefault();
  simpleTransition("destination.html");
});

crew.addEventListener("click", (e) => {
  e.preventDefault();
  simpleTransition("crew.html");
});

technology.addEventListener("click", (e) => {
  e.preventDefault();
  simpleTransition("technology.html");
});
//End Function to another page

