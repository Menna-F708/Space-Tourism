let home = document.getElementById("hoome");
let Destination = document.getElementById("destenation");
let crew = document.getElementById("crrew");
let technology = document.getElementById("techhh");
let menu = document.getElementById("Hambourg-icon");
let nav = document.getElementById("nav-hambourg");
let Destinationn = document.getElementById("Destination");
let moon = document.getElementById("moon");
let pContent = document.getElementById("p-content");
let footDestination = document.getElementById("time-weight");
let labeltitle = document.getElementById("label-title");
let spans = document.querySelectorAll(".spans span");
let mars = document.getElementById("mars-click");
let europa = document.getElementById("europa");
let titan = document.getElementById("titan");

menu.addEventListener("click", () => {
  nav.classList.toggle("apper");
});

// Loop span and underline span
spans.forEach((span) => {
  span.addEventListener("click", () => {
    spans.forEach((s) => s.classList.remove("active"));

    span.classList.add("active");
  });
});
//End Loop span and underline span



// Spans Content
moon.addEventListener("click", (e) => {
  e.preventDefault();

  labeltitle.innerHTML = `<span>Moon</span>`;
  pContent.textContent = `
  See our planet as you’ve never seen it before. 
  A perfect relaxing trip away to help regain perspective and come back refreshed. 
  While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.
  `;

  footDestination.innerHTML = `
    <div>
      <p class="p-av">Avg. distance</p>
      <h2>384,400 km</h2>
    </div>
    <div class="disapper">
      <p class="p-av">Est. travel time</p>
      <h2>3 days</h2>
    </div>
  `;

  pContent.classList.add("fade");
  footDestination.classList.add("fade");
  setTimeout(() => {
    pContent.classList.remove("fade");
    footDestination.classList.remove("fade");
  }, 500);
  console.warn("moon element not found (id: moon)");
});

mars.addEventListener("click", (e) => {
  e.preventDefault();

  labeltitle.innerHTML = `<span>Mars</span>`;
  pContent.textContent = `
    Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, 
  the tallest planetary mountain in our solar system. It’s two and a half times 
  the size of Everest!
`;

  footDestination.innerHTML = `
    <div>
      <p class="p-av">Avg. distance</p>
      <h2>  225 mil. km</h2>
    </div>
    <div class="disapper">
      <p class="p-av">Est. travel time</p>
      <h2>  9 months</h2>
    </div>
  `;

  pContent.classList.add("fade");
  footDestination.classList.add("fade");
  setTimeout(() => {
    pContent.classList.remove("fade");
    footDestination.classList.remove("fade");
  }, 500);
  console.warn("moon element not found (id: moon)");
});

europa.addEventListener("click", (e) => {
  e.preventDefault();

  labeltitle.innerHTML = `<span>Europa</span>`;
  pContent.textContent = `
    The smallest of the four Galilean moons orbiting Jupiter, Europa is a 
  winter lover’s dream. With an icy surface, it’s perfect for a bit of 
  ice skating, curling, hockey, or simple relaxation in your snug 
  wintery cabin.

  `;

  footDestination.innerHTML = `
    <div>
      <p class="p-av">Avg. distance</p>
      <h2>  628 mil. km</h2>
    </div>
    <div class="disapper">
      <p class="p-av">Est. travel time</p>
      <h2>  3 years</h2>
    </div>
  `;

  pContent.classList.add("fade");
  footDestination.classList.add("fade");
  setTimeout(() => {
    pContent.classList.remove("fade");
    footDestination.classList.remove("fade");
  }, 500);
  console.warn("moon element not found (id: moon)");
});

titan.addEventListener("click", (e) => {
  e.preventDefault();

  labeltitle.innerHTML = `<span>Titan</span>`;
  pContent.textContent = `
 The only moon known to have a dense atmosphere other than Earth, Titan 
  is a home away from home (just a few hundred degrees colder!). As a 
  bonus, you get striking views of the Rings of Saturn.
anding sites.
  `;

  footDestination.innerHTML = `
    <div>
      <p class="p-av">Avg. distance</p>
      <h2>  1.6 bil. km</h2>
    </div>
    <div class="disapper">
      <p class="p-av">Est. travel time</p>
      <h2>  7 years</h2>
    </div>
  `;

  pContent.classList.add("fade");
  footDestination.classList.add("fade");
  setTimeout(() => {
    pContent.classList.remove("fade");
    footDestination.classList.remove("fade");
  }, 500);
  console.warn("moon element not found (id: moon)");
});

//End Spans Content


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
