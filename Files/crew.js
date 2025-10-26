let menu = document.getElementById("Hambourg-icon");
let nav = document.getElementById("nav-hambourg");
const spans = document.querySelectorAll(".spans span");
const title = document.querySelector(".title");
const flight = document.querySelector(".flight");
const desc = document.querySelector(".Anousheh");
const image = document.querySelector(".right-div img");
let home = document.getElementById("hoome");
let Destination = document.getElementById("destenation");
let crew = document.getElementById("crrew");
let technology = document.getElementById("techhh");

// navbar apper
menu.addEventListener("click", () => {
  nav.classList.toggle("apper");
});
//End navbar apper

// spans loop and content
spans.forEach((span, index) => {
  span.addEventListener("click", () => {
    spans.forEach((s) => s.classList.remove("activespan"));
    span.classList.add("activespan");

    image.classList.add("fade");

    setTimeout(() => {
      if (index === 0) {
        title.textContent = "Douglas Hurley";
        flight.textContent = "Commander";
        desc.textContent = `Douglas Gerald Hurley is an American engineer, former Marine Corps pilot 
and former NASA astronaut. He launched into space for the third time as 
commander of Crew Dragon Demo-2.`;
        image.src = "../starter-code/assets/crew/image-douglas-hurley.png";
      } else if (index === 1) {
        title.textContent = "Mark Shuttleworth";
        flight.textContent = "Mission Specialist";
        desc.textContent = `Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind 
the Linux-based Ubuntu operating system. Shuttleworth became the first South 
African to travel to space as a space tourist.`;
        image.src = "../starter-code/assets/crew/image-mark-shuttleworth.png";
      } else if (index === 2) {
        title.textContent = "Victor Glover";
        flight.textContent = "Pilot";
        desc.textContent = `Pilot on the first operational flight of the SpaceX Crew Dragon to the 
International Space Station. Glover is a commander in the U.S. Navy where 
he pilots an F/A-18. He was a crew member of Expedition 64, and served as a 
station systems flight engineer.`;
        image.src = "../starter-code/assets/crew/image-victor-glover.png";
      } else if (index === 3) {
        title.textContent = "Anousheh Ansari";
        flight.textContent = "Flight Engineer";
        desc.textContent = `Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems.  
Ansari was the fourth self-funded space tourist, the first self-funded woman to 
fly to the ISS, and the first Iranian in space.`;
        image.src = "../starter-code/assets/crew/image-anousheh-ansari.png";
      }

      image.classList.remove("fade");
    }, 300);
  });
});
// spans loop and content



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
