let menu = document.getElementById("Hambourg-icon");
let nav = document.getElementById("nav-hambourg");
let home = document.getElementById("hoome");
let Destination = document.getElementById("destenation");
let crew = document.getElementById("crrew");
let technology = document.getElementById("techhh");
const spans = document.querySelectorAll(".spans span");
const title = document.querySelector(".title");
const flight = document.querySelector(".flight");
const desc = document.querySelector(".Anousheh");
const image = document.querySelector(".tech-img");
const source = document.querySelector(".tech-pic source");

// navbar apper
menu.addEventListener("click", () => {
  nav.classList.toggle("apper");
});
//End navbar apper

// Spans loop and content
spans.forEach((span, index) => {
  span.addEventListener("click", () => {
    spans.forEach((s) => s.classList.remove("activespan"));
    span.classList.add("activespan");

    image.classList.add("fade");

    setTimeout(() => {
      if (index === 0) {
        span.classList.add("aactiv")
        title.textContent = "The terminology...";
        flight.textContent = "Space capsule";
        desc.textContent = `A space capsule is an often-crewed spacecraft that uses a blunt-body reentry 
capsule to reenter the Earth's atmosphere without wings. Our capsule is where 
you'll spend your time during the flight. It includes a space gym, cinema, 
and plenty of other activities to keep you entertained.`;
        image.src =
          "../starter-code/assets/technology/image-space-capsule-landscape.jpg";
        source.srcset =
          "../starter-code/assets/technology/image-space-capsule-portrait.jpg";
      } else if (index === 1) {
        title.textContent = "The terminology...";
        flight.textContent = "Spaceport";
        desc.textContent = `A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, 
by analogy to the seaport for ships or airport for aircraft. Based in the 
famous Cape Canaveral, our spaceport is ideally situated to take advantage 
of the Earth’s rotation for launch.`;
        image.src =
          "../starter-code/assets/technology/image-spaceport-landscape.jpg";
        source.srcset =
          "../starter-code/assets/technology/image-spaceport-portrait.jpg";
      } else if (index === 2) {
        title.textContent = "The terminology...";
        flight.textContent = "Launch vehicle";
        desc.textContent = `A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a 
payload from Earth's surface to space, usually to Earth orbit or beyond. Our 
WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, 
it's quite an awe-inspiring sight on the launch pad!`;
        image.src =
          "../starter-code/assets/technology/image-launch-vehicle-landscape.jpg";
        source.srcset =
          "../starter-code/assets/technology/image-launch-vehicle-portrait.jpg";
      }

      image.classList.remove("fade");
    }, 300);
  });
});
//End Spans loop and content

// Function to Another page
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
//End Function to Another page
