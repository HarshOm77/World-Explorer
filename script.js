
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// World Explorer - repaired version
// Country data included offline; other countries are looked up online.

const $ = (id) => document.getElementById(id);

const countries = [
  { name:"India", flag:"🇮🇳", continent:"Asia", region:"Southern Asia", capital:"New Delhi", currency:"Indian Rupee", language:"Hindi, English", population:"About 1.4 billion", fact:"India is known for its diverse cultures, languages, festivals and landscapes.", lat:20.6, lon:78.9 },
  { name:"Pakistan", flag:"🇵🇰", continent:"Asia", region:"Southern Asia", capital:"Islamabad", currency:"Pakistani Rupee", language:"Urdu, English", population:"About 250 million", fact:"Pakistan is home to mountain ranges including the Karakoram and the world's second-highest mountain, K2.", lat:30.4, lon:69.3 },
  { name:"China", flag:"🇨🇳", continent:"Asia", region:"Eastern Asia", capital:"Beijing", currency:"Chinese Yuan", language:"Mandarin", population:"About 1.4 billion", fact:"China is home to the Great Wall and many ancient historical sites.", lat:35.9, lon:104.2 },
  { name:"Japan", flag:"🇯🇵", continent:"Asia", region:"Eastern Asia", capital:"Tokyo", currency:"Japanese Yen", language:"Japanese", population:"About 123 million", fact:"Japan is an island country famous for technology and Mount Fuji.", lat:36.2, lon:138.2 },
  { name:"Indonesia", flag:"🇮🇩", continent:"Asia", region:"Southeastern Asia", capital:"Jakarta", currency:"Indonesian Rupiah", language:"Indonesian", population:"About 284 million", fact:"Indonesia is a large archipelago made up of thousands of islands.", lat:-2.5, lon:118 },
  { name:"Saudi Arabia", flag:"🇸🇦", continent:"Asia", region:"Western Asia", capital:"Riyadh", currency:"Saudi Riyal", language:"Arabic", population:"About 35 million", fact:"Saudi Arabia contains large desert regions, including the Rub' al Khali.", lat:23.9, lon:45.1 },
  { name:"Turkey", flag:"🇹🇷", continent:"Asia", region:"Western Asia", capital:"Ankara", currency:"Turkish Lira", language:"Turkish", population:"About 85 million", fact:"Turkey lies across both Europe and Asia.", lat:38.9, lon:35.2 },
  { name:"Australia", flag:"🇦🇺", continent:"Oceania", region:"Australia and Oceania", capital:"Canberra", 

currency:"Australian Dollar", language:"English", population:"About 27 million", fact:"Australia is famous for unique wildlife and the Great Barrier Reef.", lat:-25.3, lon:133.8 },
  { name:"New Zealand", flag:"🇳🇿", continent:"Oceania", region:"Australia and Oceania", capital:"Wellington", currency:"New Zealand Dollar", language:"English, Māori", population:"About 5.3 million", fact:"New Zealand is famous for mountains, lakes and beautiful coastlines.", lat:-40.9, lon:174.9 },
  { name:"United States", flag:"🇺🇸", continent:"North America", region:"North America", capital:"Washington, D.C.", currency:"US Dollar", language:"English", population:"About 340 million", fact:"The United States contains many different landscapes, from deserts to forests.", lat:39.8, lon:-98.6 },

  { name:"Canada", flag:"🇨🇦", continent:"North America", region:"North America", capital:"Ottawa", currency:"Canadian Dollar", language:"English, French", population:"About 41 million", fact:"Canada is known for its lakes, forests and vast natural landscapes.", lat:56.1, lon:-106.3 },
  { name:"Mexico", flag:"🇲🇽", continent:"North America", region:"North America", capital:"Mexico City", currency:"Mexican Peso", language:"Spanish", population:"About 130 million", fact:"Mexico has ancient archaeological sites and rich cultural traditions.", lat:23.6, lon:-102.5 },
  { name:"Brazil", flag:"🇧🇷", continent:"South America", region:"South America", capital:"Brasília", currency:"Brazilian Real", language:"Portuguese", population:"About 212 million", fact:"Brazil contains most of the Amazon rainforest.", lat:-10.8, lon:-52.9 

},
  { name:"Argentina", flag:"🇦🇷", continent:"South America", region:"South America", capital:"Buenos Aires", currency:"Argentine Peso", language:"Spanish", population:"About 46 million", fact:"Argentina is home to parts of the Andes Mountains and Patagonia.", lat:-38.4, lon:-63.6 },
  { name:"United Kingdom", flag:"🇬🇧", continent:"Europe", region:"Western Europe", capital:"London", currency:"Pound Sterling", language:"English", population:"About 69 million", fact:"The United Kingdom is made up of England, Scotland, Wales and Northern Ireland.", lat:55.4, lon:-3.4 },
  { name:"France", flag:"🇫🇷", continent:"Europe", region:"Western Europe", capital:"Paris", currency:"Euro", language:"French", population:"About 68 million", fact:"France is famous for art, architecture and the Eiffel Tower.", lat:46.2, 

lon:2.2 },
  { name:"Germany", flag:"🇩🇪", continent:"Europe", region:"Central Europe", capital:"Berlin", currency:"Euro", language:"German", population:"About 84 million", fact:"Germany is known for its engineering, forests and historic castles.", lat:51.2, lon:10.4 },
  { name:"Italy", flag:"🇮🇹", continent:"Europe", region:"Southern Europe", capital:"Rome", currency:"Euro", language:"Italian", population:"About 59 million", fact:"Italy is home to the Colosseum and many famous historical landmarks.", lat:41.9, lon:12.6 },
  { name:"Spain", flag:"🇪🇸", continent:"Europe", region:"Southern Europe", capital:"Madrid", currency:"Euro", language:"Spanish", population:"About 49 million", fact:"Spain is known for its historic architecture and varied landscapes.", lat:40.5, lon:-3.7 },

  { name:"Russia", flag:"🇷🇺", continent:"Europe", region:"Eastern Europe and Northern Asia", capital:"Moscow", currency:"Russian Ruble", language:"Russian", population:"About 144 million", fact:"Russia is the largest country in the world by land area.", lat:61.5, lon:105.3 },
  { name:"Egypt", flag:"🇪🇬", continent:"Africa", region:"Northern Africa", capital:"Cairo", currency:"Egyptian Pound", language:"Arabic", population:"About 116 million", fact:"Egypt is famous for its ancient pyramids and the Nile River.", lat:26.8, lon:30.8 },
  { name:"South Africa", flag:"🇿🇦", continent:"Africa", region:"Southern Africa", capital:"Pretoria", currency:"South African Rand", language:"Multiple official languages", population:"About 64 million", fact:"South Africa has diverse wildlife and several different ecosystems.", lat:-30.6, 

lon:22.9 },
  { name:"Kenya", flag:"🇰🇪", continent:"Africa", region:"Eastern Africa", capital:"Nairobi", currency:"Kenyan Shilling", language:"Swahili, English", population:"About 56 million", fact:"Kenya is known for its wildlife reserves and long-distance runners.", lat:0.2, lon:37.9 },
  { name:"Nigeria", flag:"🇳🇬", continent:"Africa", region:"Western Africa", capital:"Abuja", currency:"Nigerian Naira", language:"English", population:"About 230 million", fact:"Nigeria is Africa's most populous country.", lat:9.1, lon:8.7 }
];

const continents = {
  "Asia": { title:"Asia", type:"Continent", detail:"Largest continent by area and population.", fact:"Asia contains many different climates, cultures, languages and landscapes.", lat:34, lon:100 },

  "Africa": { title:"Africa", type:"Continent", detail:"Second-largest continent by area.", fact:"Africa is home to the Sahara Desert, the Nile River and diverse wildlife.", lat:2, lon:20 },
  "Europe": { title:"Europe", type:"Continent", detail:"A continent with many countries and historic cities.", fact:"Europe has a rich history, varied landscapes and many different languages.", lat:50, lon:15 },
  "North America": { title:"North America", type:"Continent", detail:"A continent stretching from the Arctic to Central America.", fact:"North America includes large forests, mountains, plains and major lakes.", lat:40, lon:-100 },
  "South America": { title:"South America", type:"Continent", detail:"A continent known for the Andes and Amazon rainforest.", fact:"The Amazon Basin contains one of the world's largest tropical rainforests.", lat:-15, lon:-60 },

  "Oceania": { title:"Oceania", type:"Continent/region", detail:"Includes Australia, New Zealand and many Pacific islands.", fact:"Oceania is known for its island nations, reefs and unique wildlife.", lat:-20, lon:150 },
  "Antarctica": { title:"Antarctica", type:"Continent", detail:"The southernmost continent, covered mostly by ice.", fact:"Antarctica has no permanent resident population and is the coldest continent.", lat:-82, lon:0 }
};

const oceans = {
  "Pacific Ocean": { title:"Pacific Ocean", type:"Ocean", detail:"The largest and deepest ocean on Earth.", fact:"The Pacific Ocean stretches between Asia and Australia and the Americas.", lat:0, lon:-150 },
  "Atlantic Ocean": { title:"Atlantic Ocean", type:"Ocean", detail:"The second-largest ocean.", fact:"The Atlantic Ocean separates the Americas from Europe and Africa.", lat:0, lon:-30 },
  "Indian Ocean": { title:"Indian Ocean", type:"Ocean", detail:"The third-largest ocean.", fact:"The Indian Ocean lies between Africa, Asia, Australia and the Southern Ocean.", lat:-20, lon:80 },
  "Southern Ocean": { title:"Southern Ocean", type:"Ocean", detail:"The ocean surrounding Antarctica.", fact:"The Southern Ocean encircles Antarctica and is known for cold currents.", lat:-60, lon:0 },
  "Arctic Ocean": { title:"Arctic Ocean", type:"Ocean", detail:"The smallest and shallowest ocean.", fact:"The Arctic Ocean surrounds the region around the North Pole.", lat:80, lon:0 }
};

function normalize(value) {
  return String(value || 

"").trim().toLowerCase().replace(/\s+/g, " ");
}

function showCountry(country) {
  $("country-flag").textContent = country.flag || "🌍";
  $("country-name").textContent = country.name;
  $("country-continent").textContent = `${country.continent} • ${country.region || country.continent}`;
  $("country-capital").textContent = country.capital || "Not available";
  $("country-currency").textContent = country.currency || "Not available";
  $("country-language").textContent = country.language || "Not available";
  $("country-population").textContent = country.population || "Not available";
  $("country-fact").textContent = country.fact || `${country.name} is a country in ${country.continent}.`;

  $("search-message").textContent = "";
}

function showPlace(place) {
  $("country-flag").textContent = place.type === "Ocean" ? "🌊" : "🌍";
  $("country-name").textContent = place.title;
  $("country-continent").textContent = place.type;
  $("country-capital").textContent = "Not applicable";
  $("country-currency").textContent = "Not applicable";
  $("country-language").textContent = "Varies by region";
  $("country-population").textContent = place.detail;
  $("country-fact").textContent = place.fact;
  $("search-message").textContent = "";
}

let selectedCountry = countries[0];
showCountry(selectedCountry);

// Add search suggestions for all built-in places.
const datalist = $("country-options");
[...countries.map(c => c.name), ...Object.keys(continents), ...Object.keys(oceans)].forEach(name => {
  const option = document.createElement("option");
  option.value = name;
  datalist.appendChild(option);
});

function focusOnCoordinates(lat, lon) {
  if (!globeReady || !earthGroup || !controls) return;
  const surfacePoint = latLonToVector(lat, lon).normalize();
  const towardCamera = new THREE.Vector3(0, 0, 1);

  earthGroup.quaternion.setFromUnitVectors(surfacePoint, towardCamera);
  controls.target.set(0, 0, 0);
  controls.update();
}

function focusOnCountry(country) {
  focusOnCoordinates(country.lat, country.lon);
}

async function searchPlace() {
  const raw = $("country-search").value.trim();
  const query = normalize(raw);

  if (!query) {
    $("search-message").textContent = "Please enter a country, continent or ocean.";
    return;

  }

  const country = countries.find(c => normalize(c.name) === query);
  if (country) {
    selectedCountry = country;
    showCountry(country);
    focusOnCountry(country);
    $("coordinates").textContent = `${country.lat.toFixed(1)}° • ${country.lon.toFixed(1)}°`;
    return;
  }

  const continentName = Object.keys(continents).find(name => normalize(name) === query);
  if (continentName) {
    const place = continents[continentName];
    showPlace(place);
    focusOnCoordinates(place.lat, place.lon);
    $("coordinates").textContent = `$

{place.lat.toFixed(1)}° • ${place.lon.toFixed(1)}°`;
    $("continent-message").textContent = `Exploring ${continentName}.`;
    return;
  }

  const oceanName = Object.keys(oceans).find(name => normalize(name) === query);
  if (oceanName) {
    const place = oceans[oceanName];
    showPlace(place);
    focusOnCoordinates(place.lat, place.lon);
    $("coordinates").textContent = `${place.lat.toFixed(1)}° • ${place.lon.toFixed(1)}°`;
    return;
  }

  $("search-message").textContent = "Searching online...";

  const button = $("search-btn");
  button.disabled = true;

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(raw)}?fields=name,flags,region,subregion,capital,currencies,languages,population,latlng`,
      { headers: { Accept: "application/json" } }
    );
    if (!response.ok) throw new Error("No matching country");
    const results = await response.json();
    const result = results.find(item =>
      normalize(item.name?.common) === query ||
      normalize(item.name?.official) === query
    ) || results[0];

    if (!result) throw new Error("No matching country");

    const fetched = {
      name: result.name?.common || raw,
      flag: result.flags?.emoji || "🌍",
      continent: result.region || "Unknown",
      region: result.subregion || result.region || "Unknown",
      capital: result.capital?.[0] || "Not available",
      currency: Object.values(result.currencies || {}).map(x => x.name).join(", ") || "Not available",
      language: Object.values(result.languages || {}).join(", ") || "Not available",
      population: result.population ? result.population.toLocaleString() : "Not available",
      fact: `${result.name?.common || raw} is a country in ${result.region || "the world"}.`,

      lat: result.latlng?.[0] ?? 0,
      lon: result.latlng?.[1] ?? 0
    };

    selectedCountry = fetched;
    showCountry(fetched);
    focusOnCountry(fetched);
    $("coordinates").textContent = `${fetched.lat.toFixed(1)}° • ${fetched.lon.toFixed(1)}°`;

  } catch (error) {
    $("search-message").textContent = "Place not found. Check the spelling or internet connection.";
  } finally {
    button.disabled = false;
  }
}

$("search-btn").addEventListener("click", searchPlace);


$("country-search").addEventListener("keydown", event => {
  if (event.key === "Enter") searchPlace();
});

document.querySelectorAll(".continent-card").forEach(card => {
  card.addEventListener("click", () => {
    const name = card.dataset.continent;
    const place = continents[name];

    if (!place) return;

    document.querySelectorAll(".continent-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");

    showPlace(place);
    focusOnCoordinates(place.lat, place.lon);


    $("continent-message").textContent = `${name}: ${place.detail}`;
    $("coordinates").textContent = `${place.lat.toFixed(1)}° • ${place.lon.toFixed(1)}°`;
  });
});

// -------------------- 3D GLOBE --------------------

const container = $("globe-container");

let scene, camera, renderer, controls, earth, earthGroup, raycaster;
let globeReady = false;
let isRotating = true;
let animationId = null;

const EARTH_RADIUS = 2;

function latLonToVector(lat, lon, radius = EARTH_RADIUS) {

  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function initGlobe() {
  try {
    scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    camera = new 

THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.7);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 10;

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunlight.position.set(-5, 3, 5);
    scene.add(sunlight);

    // Star background
    const starsGeometry = new THREE.BufferGeometry();
    const starPoints = [];

    for (let i = 0; i < 1400; i++) {
      starPoints.push(
        (Math.random() - 0.5) * 90,

        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90
      );
    }

    starsGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPoints, 3)
    );

    scene.add(new THREE.Points(
      starsGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.045,
        transparent: true,
        opacity: 0.8
      })
    ));

    earthGroup = new THREE.Group();
    scene.add(earthGroup);

    earth = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS, 64, 64),
      new THREE.MeshPhongMaterial({
        color: 0x327eaf,
        shininess: 18
      })
    );

    earthGroup.add(earth);

    // Atmosphere
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS * 1.035, 64, 64),
      new THREE.MeshBasicMaterial({
        color: 0x4baeff,
        transparent: true,

        opacity: 0.13,
        side: THREE.BackSide
      })
    );

    earthGroup.add(atmosphere);

    raycaster = new THREE.Raycaster();

    // Earth texture
    const loader = new THREE.TextureLoader();

    loader.load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
      texture => {
        texture.colorSpace = THREE.SRGBColorSpace;
        earth.material.map = texture;
        earth.material.color.set(0xffffff);
        earth.material.needsUpdate = true;

        $("globe-loading").style.display = "none";
      },
      undefined,
      () => {
        $("globe-loading").textContent =
          "Earth texture unavailable. Showing a simplified globe.";

        setTimeout(() => {
          $("globe-loading").style.display = "none";
        }, 3500);
      }
    );

    globeReady = true;
    $("globe-loading").style.display = "none";

    animate();
    resizeGlobe();

  } catch (error) {
    console.error("Globe initialization failed:", error);

    $("globe-loading").textContent =
      "3D globe could not start. Please use an updated browser with WebGL support.";
  }
}

function animate() {
  animationId = requestAnimationFrame(animate);

  if (isRotating && earthGroup) {
    earthGroup.rotation.y += 0.00065;
  }

  if (controls) controls.update();

  if (renderer && scene && camera) {
    renderer.render(scene, camera);

  }
}

function resizeGlobe() {
  if (!camera || !renderer) return;

  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
}

window.addEventListener("resize", resizeGlobe);


// Click the globe without interfering with dragging.
let pointerStart = null;

container.addEventListener("pointerdown", event => {
  pointerStart = {
    x: event.clientX,
    y: event.clientY
  };
});

container.addEventListener("pointerup", event => {
  if (!pointerStart || !globeReady) return;

  const moved = Math.hypot(
    event.clientX - pointerStart.x,
    event.clientY - pointerStart.y
  );

  pointerStart = null;

  if (moved > 6) return;

  const rect = renderer.domElement.getBoundingClientRect();

  const pointer = new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1
  );

  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObject(earth, false);

  if (!hits.length) return;

  const local = earthGroup.worldToLocal(
    hits[0].point.clone()
  ).normalize();

  const latitude = THREE.MathUtils.radToDeg(
    Math.asin(THREE.MathUtils.clamp(local.y, -1, 1))
  );

  // Corrected longitude calculation.
  let longitude = THREE.MathUtils.radToDeg(
    Math.atan2(-local.z, local.x)
  );

  longitude = ((longitude + 540) % 360) - 180;

  const nearest = findNearestCountry(latitude, longitude);


  selectedCountry = nearest;
  showCountry(nearest);

  $("coordinates").textContent =
    `${latitude.toFixed(1)}° • ${longitude.toFixed(1)}°`;
});

function findNearestCountry(lat, lon) {
  let nearest = countries[0];
  let best = Infinity;

  for (const country of countries) {
    const dLat = country.lat - lat;

    let dLon = Math.abs(country.lon - lon);
    dLon = Math.min(dLon, 360 - dLon);

    const distance =
      dLat * dLat +
      Math.pow(

        dLon * Math.cos(THREE.MathUtils.degToRad(lat)),
        2
      );

    if (distance < best) {
      best = distance;
      nearest = country;
    }
  }

  return nearest;
}

// -------------------- GLOBE CONTROLS --------------------

$("rotate-btn").addEventListener("click", () => {
  isRotating = !isRotating;

  $("rotate-btn").textContent =

    isRotating ? "Ⅱ Pause" : "▶ Play";
});

$("zoom-in").addEventListener("click", () => {
  if (!camera || !controls) return;

  camera.position.multiplyScalar(0.82);

  camera.position.clampLength(
    controls.minDistance,
    controls.maxDistance
  );
});

$("zoom-out").addEventListener("click", () => {
  if (!camera || !controls) return;

  camera.position.multiplyScalar(1.22);

  camera.position.clampLength(

    controls.minDistance,
    controls.maxDistance
  );
});

$("reset-view").addEventListener("click", () => {
  if (!camera || !controls) return;

  camera.position.set(0, 0, 6.7);
  controls.target.set(0, 0, 0);

  earthGroup.rotation.set(0, 0, 0);
  earthGroup.quaternion.identity();

  controls.update();

  $("coordinates").textContent = "EARTH • 3D";
});

// -------------------- QUIZ --------------------

const questions = [
  {
    question:"Which is the largest continent on Earth?",
    options:["Africa","Asia","Europe","Australia"],
    answer:1,
    explanation:"Asia is the largest continent by land area."
  },
  {
    question:"What is the capital city of Japan?",
    options:["Seoul","Beijing","Tokyo","Bangkok"],
    answer:2,
    explanation:"Tokyo is the capital of Japan."
  },
  {
    question:"Which country is famous for the Great Pyramids of Giza?",

    options:["Egypt","Brazil","Canada","Italy"],
    answer:0,
    explanation:"The Great Pyramids of Giza are in Egypt."
  },
  {
    question:"Which ocean is the largest?",
    options:["Indian Ocean","Arctic Ocean","Atlantic Ocean","Pacific Ocean"],
    answer:3,
    explanation:"The Pacific Ocean is the largest ocean on Earth."
  },
  {
    question:"Which continent contains the Amazon rainforest?",
    options:["Europe","South America","Asia","Antarctica"],
    answer:1,
    explanation:"The Amazon rainforest is mainly in South America."
  }

];

let currentQuestion = 0;
let score = 0;
let answered = false;

function displayQuestion() {
  const q = questions[currentQuestion];

  answered = false;

  $("question-number").textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  $("question-text").textContent = q.question;
  $("score").textContent = score;

  $("progress-bar").style.width =
    `${(currentQuestion / questions.length) * 100}%`;


  $("quiz-feedback").textContent = "";
  $("next-question").disabled = true;

  $("next-question").textContent =
    currentQuestion === questions.length - 1
      ? "See My Result →"
      : "Next Question →";

  $("quiz-result").hidden = true;
  $("answer-options").hidden = false;
  $("answer-options").replaceChildren();

  q.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-option";

    button.textContent =
      `${String.fromCharCode(65 + index)}. $

{option}`;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    $("answer-options").appendChild(button);
  });
}

function selectAnswer(index) {
  if (answered) return;

  answered = true;

  const q = questions[currentQuestion];

  document.querySelectorAll(".answer-option").forEach((button, i) => {
    button.disabled = true;

    if (i === q.answer) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  if (index === q.answer) {
    score += 20;

    $("quiz-feedback").textContent =
      "✓ Correct! " + q.explanation;
  } else {
    $("quiz-feedback").textContent =
      "Not quite. " + q.explanation;
  }

  $("score").textContent = score;
  $("next-question").disabled = false;
}

function showQuizResult() {
  $("answer-options").hidden = true;

  $("quiz-feedback").textContent = "";
  $("next-question").hidden = true;

  $("progress-bar").style.width = "100%";
  $("question-number").textContent = "QUIZ COMPLETED";

  const message = score === 100
    ? "Amazing! You are a World Explorer champion!"
    : score >= 60
      ? "Great job! You know a lot about our planet."
      : "Good effort! Keep exploring and try again.";

  $("quiz-result").hidden = false;

  $("quiz-result").innerHTML = `
    <div style="font-size:42px">🏆</div>
    <h2>Your Score: ${score} / 100</h2>
    <p>${message}</p>

    <button id="restart-quiz" type="button">↻ Play Again</button>
  `;

  $("restart-quiz").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  $("next-question").hidden = false;

  displayQuestion();
}

$("next-question").addEventListener("click", () => {
  if (!answered) return;

  if (currentQuestion === questions.length - 

1) {
    showQuizResult();
  } else {
    currentQuestion++;
    displayQuestion();
  }
});

// -------------------- START WEBSITE --------------------

displayQuestion();
initGlobe();
