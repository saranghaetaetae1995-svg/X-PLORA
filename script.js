'use strict';

/**
 * navbar toggle
 */
const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
};

navToggleEvent(navElemArr);

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");
const logoImg = document.querySelector(".header-top .logo img");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
    logoImg.classList.add("rotate");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
    logoImg.classList.remove("rotate");
  }
});

const placesData = [
  {name:"Taj Mahal", location:"Agra, India", description:"An ivory-white marble mausoleum on the south bank of the Yamuna river.", image:`https://source.unsplash.com/featured/?taj%20mahal`, rating:5, reviews:9843, reviewsData:[], category:"historical", coordinates:{lat:27.1751,lng:78.0421}},
  {name:"Qutub Minar", location:"Delhi, India", description:"A UNESCO World Heritage site with a soaring minaret.", image:`https://source.unsplash.com/featured/?qutub%20minar`, rating:4.5,reviews:5120,reviewsData:[],category:"historical",coordinates:{lat:28.5244,lng:77.1855}},


  {name:"Charminar", location:"Hyderabad, India", description:"Iconic 16th‑century mosque with four grand arches.", image:`https://source.unsplash.com/featured/?charminar`, rating:4,reviews:4670,reviewsData:[],category:"historical",coordinates:{lat:17.3616,lng:78.4747}},
  {name:"Hawa Mahal", location:"Jaipur, India", description:"Palace of winds with an ornate facade.", image:`https://source.unsplash.com/featured/?hawa%20mahal`, rating:4.5,reviews:3896,reviewsData:[],category:"historical",coordinates:{lat:26.9239,lng:75.8267}},
  {name:"Goa Beaches", location:"Goa, India", description:"Sun‑drenched beaches with vibrant nightlife.", image:`https://source.unsplash.com/featured/?goa%20beach`, rating:4,reviews:3489,reviewsData:[],category:"beaches",coordinates:{lat:15.2993,lng:74.1240}},
  {name:"Kerala Backwaters", location:"Alleppey, India", description:"Network of tranquil canals and houseboats.", image:`https://source.unsplash.com/featured/?kerala%20backwaters`, rating:4.5,reviews:1145,reviewsData:[],category:"beaches",coordinates:{lat:9.4981,lng:76.3388}},
  {name:"Leh-Ladakh", location:"Jammu & Kashmir, India", description:"High‑altitude desert with monasteries.", image:`https://source.unsplash.com/featured/?leh%20ladakh`, rating:5,reviews:6078,reviewsData:[],category:"adventure",coordinates:{lat:34.1526,lng:77.5771}},
  {name:"Manali", location:"Himachal Pradesh, India", description:"Himalayan hill station popular for trekking.", image:`https://source.unsplash.com/featured/?manali`, rating:4,reviews:2550,reviewsData:[],category:"hillstations",coordinates:{lat:32.2432,lng:77.1892}},
  {name:"Rishikesh", location:"Uttarakhand, India", description:"Yoga capital and adventure sports hub.", image:`https://source.unsplash.com/featured/?rishikesh`, rating:4,reviews:1980,reviewsData:[],category:"adventure",coordinates:{lat:30.0869,lng:78.2676}},
  {name:"Bhangarh Fort", location:"Rajasthan, India", description:"Ruined fort said to be cursed.", image:`https://source.unsplash.com/featured/?bhangarh%20fort`, rating:3.5,reviews:1200,reviewsData:[],category:"horror",coordinates:{lat:27.1066,lng:76.2720}},
  {name:"Dumas Beach", location:"Gujarat, India", description:"Dark sand beach with eerie folklore.", image:`https://source.unsplash.com/featured/?dumas%20beach`, rating:3,reviews:980,reviewsData:[],category:"horror",coordinates:{lat:20.9910,lng:72.7690}},
  {name:"Mukesh Mills", location:"Mumbai, India", description:"Abandoned textile mill with ghost stories.", image:`https://source.unsplash.com/featured/?abandoned%20mill`, rating:3.5,reviews:760,reviewsData:[],category:"horror",coordinates:{lat:19.0391,lng:72.8646}},
  {name:"Mysore Palace", location:"Mysore, India", description:"Grand royal palace with illumination nights.", image:`https://source.unsplash.com/featured/?mysore%20palace`, rating:4.5,reviews:3050,reviewsData:[],category:"historical",coordinates:{lat:12.3051,lng:76.6551}},
  {name:"Konark Sun Temple", location:"Odisha, India", description:"Sun temple shaped as a colossal chariot.", image:`https://source.unsplash.com/featured/?konark%20sun%20temple`, rating:4,reviews:2160,reviewsData:[],category:"historical",coordinates:{lat:19.8876,lng:86.0948}},
  {name:"Ajanta Caves", location:"Maharashtra, India", description:"Rock-cut Buddhist cave monuments.", image:`https://source.unsplash.com/featured/?ajanta%20caves`, rating:4.5,reviews:1890,reviewsData:[],category:"historical",coordinates:{lat:20.5520,lng:75.7033}},
  {name:"Ooty", location:"Tamil Nadu, India", description:"Scenic hill station with tea gardens.", image:`https://source.unsplash.com/featured/?ooty`, rating:4,reviews:1400,reviewsData:[],category:"hillstations",coordinates:{lat:11.4064,lng:76.6950}},
  {name:"Andaman Islands", location:"Andaman & Nicobar, India", description:"Tropical beaches and coral reefs.", image:`https://source.unsplash.com/featured/?andaman%20islands`, rating:4,reviews:2200,reviewsData:[],category:"beaches",coordinates:{lat:11.7401,lng:92.6586}},
  {name:"Nainital", location:"Uttarakhand, India", description:"Lake town surrounded by hills.", image:`https://source.unsplash.com/featured/?nainital`, rating:4,reviews:1310,reviewsData:[],category:"hillstations",coordinates:{lat:29.3919,lng:79.4542}},
  {name:"Sunderbans", location:"West Bengal, India", description:"Largest mangrove forest with tigers.", image:`https://source.unsplash.com/featured/?sunderbans`, rating:3.5,reviews:870,reviewsData:[],category:"adventure",coordinates:{lat:21.9497,lng:88.9508}},
  {name:"Golden Temple", location:"Amritsar, India", description:"Sikhism's holiest gurdwara.", image:`https://source.unsplash.com/featured/?golden%20temple`, rating:5,reviews:4120,reviewsData:[],category:"historical",coordinates:{lat:31.6200,lng:74.8765}},
];

// populate sample reviewsData
function generateReviews(total) {
  const sampleNames = ["Ananya","Rahul","Priya","Vikram","Sneha","Amit","Deepa"];
  const sampleComments = [
    "Amazing experience!", "Would visit again.", "Worth every rupee.", "Beautiful place, very crowded.", "A must-see in India.", "History comes alive here.", "Clean and well-maintained."
  ];
  const count = Math.min(5, Math.floor(total / 1000));
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      user: sampleNames[Math.floor(Math.random() * sampleNames.length)],
      rating: Math.floor(Math.random() * 5) + 1,
      comment: sampleComments[Math.floor(Math.random() * sampleComments.length)]
    });
  }
  return arr;
}

placesData.forEach(p => {
  p.reviewsData = generateReviews(p.reviews);
});

// generate package dataset based on placesData
const packagesData = placesData.map(place => ({
  name: `${place.name} Explorer Package`,
  description: `Enjoy a ${Math.floor(Math.random()*5)+3}-day tour of ${place.name} and nearby attractions.`,
  image: place.image,
  days: Math.floor(Math.random()*5)+3,
  pax: Math.floor(Math.random()*4)+2,
  price: (Math.floor(Math.random()*20000)+5000),
  category: place.category,
  link: '#'
}));

const allPlaces = placesData;

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lat2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d.toFixed(1);
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}


function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const userCoordinates = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      updateDestinations(userCoordinates);
    }, () => {
      alert("Geolocation is not supported by this browser.");
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

document.addEventListener("DOMContentLoaded", getUserLocation);

const firstSecondaryBtn = document.querySelector(".btn.btn-secondary");
if (firstSecondaryBtn) {
  firstSecondaryBtn.addEventListener("click", function() {
    window.location.href = "mailto:vinaydattarao@gmail.com";
  });
}

function scrollToFooterTop() {
  const footerTop = document.querySelector('.footer-top');
  footerTop.scrollIntoView({ behavior: 'smooth' });
}

// ---------- additional features ----------
let userCoords = { lat: 0, lng: 0 };
// `allPlaces` defined earlier as alias for placesData

function createPlaceCard(place, includeClick = true) {
  const distanceSpan = place.coordinates ? 
    `<span class="distance">(${getDistanceFromLatLonInKm(userCoords.lat, userCoords.lng, place.coordinates.lat, place.coordinates.lng)} km)</span>` : '';
  const reviewArr = place.reviewsData || [];
  const reviewCount = reviewArr.length || place.reviews || 0;
  const avgRating = reviewArr.length ? (reviewArr.reduce((s,r)=>s+r.rating,0)/reviewArr.length).toFixed(1) : (place.rating || 0);
  return `
    <div class="popular-card" ${includeClick ? `onclick="showDetails('${place.name}');recommend('${place.category}')"` : ''}>
      <figure class="card-img">
        <img decoding="async" src="${place.image}" alt="${place.name}" loading="lazy">
      </figure>
      <div class="card-content">
        <div class="card-rating">
          ${avgRating} <span>(${reviewCount} reviews)</span>
        </div>
        <p class="card-subtitle">
          <a href="#">${place.location}</a>
          ${distanceSpan}
        </p>
        <h3 class="h3 card-title">
          <a href="#">${place.name}</a>
        </h3>
        <p class="card-text">
          ${place.description}
        </p>
      </div>
    </div>
  `;
}

function updateDestinations(userCoordinates) {
  userCoords = userCoordinates;
  const destinationList = document.querySelector(".popular-list");
  destinationList.innerHTML = "";

  allPlaces.forEach(place => {
    const listItem = document.createElement("li");
    listItem.innerHTML = createPlaceCard(place);
    destinationList.appendChild(listItem);
  });

  // initialize categories, recommendations, and packages
  filterByCategory('all');
  displayPackages();
  const lastCat = localStorage.getItem('lastCategory');
  if (lastCat) {
    recommend(lastCat);
  }
}

function filterByCategory(category) {
  const list = document.querySelector(".category-list");
  list.innerHTML = "";
  const filtered = category === 'all' ? allPlaces : allPlaces.filter(p => p.category === category);
  filtered.forEach(place => {
    const li = document.createElement('li');
    li.innerHTML = createPlaceCard(place, false);
    list.appendChild(li);
  });
  localStorage.setItem('lastCategory', category);
  recommend(category);
  displayPackages(category);
}

function recommend(category) {
  const recList = document.querySelector('.recommended-list');
  recList.innerHTML = '';
  const candidates = allPlaces.filter(p => p.category === category);
  if (category === 'all') {
    candidates.push(...allPlaces.slice(0,3));
  }
  candidates.forEach(place => {
    const li = document.createElement('li');
    li.innerHTML = createPlaceCard(place, false);
    recList.appendChild(li);
  });
}

// display packages, optionally filtering by category
function displayPackages(category) {
  const list = document.querySelector('.package-list');
  if (!list) return;
  list.innerHTML = '';
  let items = packagesData;
  if (category) {
    items = items.filter(p => p.category === category);
  }
  if (items.length === 0) {
    list.innerHTML = '<p class="no-packages">No packages available for this category.</p>';
    return;
  }
  items.forEach(pkg => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="package-card">
        <figure class="card-banner">
          <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
        </figure>
        <div class="card-content">
          <h3 class="h3 card-title">${pkg.name}</h3>
          <p class="card-text">${pkg.description}</p>
          <ul class="card-meta-list">
            <li class="card-meta-item"><div class="meta-box"><p class="text">${pkg.days}D</p></div></li>
            <li class="card-meta-item"><div class="meta-box"><p class="text">Pax: ${pkg.pax}</p></div></li>
            <li class="card-meta-item"><div class="meta-box"><p class="text">India</p></div></li>
          </ul>
        </div>
        <div class="card-price">
          <div class="wrapper">
            <p class="reviews">( ${Math.floor(pkg.price/1000)} reviews )</p>
          </div>
          <p class="price">₹${pkg.price}<span>/ per person</span></p>
          <a href="${pkg.link}" class="btn btn-secondary">Book Now</a>
        </div>
      </div>
    `;
    list.appendChild(li);
  });
}

// showDetails now navigates to a detailed page, even for external search terms
function showDetails(placeName) {
  const encoded = encodeURIComponent(placeName);
  const found = allPlaces.find(p => p.name === placeName);
  if (found) {
    window.location.href = `details.html?name=${encoded}`;
  } else {
    // flag as external so details page will fetch online data
    window.location.href = `details.html?name=${encoded}&external=1`;
  }
}

// search handler
const searchInput = document.getElementById('search-input');
if (searchInput) {
  searchInput.addEventListener('input', function (e) {
    const term = e.target.value.trim().toLowerCase();
    if (!term) {
      if (document.querySelector('.popular-list')) {
        updateDestinations(userCoords);
        displayPackages();
      }
      if (document.querySelector('.horror-list')) {
        populateHorrorPage();
      }
      return;
    }
    let results = allPlaces.filter(p => p.name.toLowerCase().includes(term) || p.location.toLowerCase().includes(term));
    const list = document.querySelector('.popular-list') || document.querySelector('.horror-list') || document.querySelector('.search-results');
    if (!list) return;
    list.innerHTML = '';
    if (results.length === 0) {
      // try fetching online from Wikipedia for additional info
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(term)}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.title) {
            const extPlace = {
              name: data.title,
              location: data.title,
              description: data.extract || 'Description unavailable.',
              image: data.thumbnail ? data.thumbnail.source : `https://source.unsplash.com/featured/?${encodeURIComponent(term)}`,
              rating: 0,
              reviews: 0,
              reviewsData: [],
              category: 'all'
            };
            list.innerHTML = '';
            const li = document.createElement('li');
            li.innerHTML = createPlaceCard(extPlace);
            list.appendChild(li);
            recommend(extPlace.category);
            displayPackages(extPlace.category);
          } else {
            list.innerHTML = '<p class="no-packages">No matching destinations found.</p>';
          }
        })
        .catch(() => {
          list.innerHTML = '<p class="no-packages">No matching destinations found.</p>';
        });
    }
  });
}


// horror entries are part of placesData; populateHorror will filter them dynamically on index

function populateHorror() {
  const list = document.querySelector('.horror-list');
  if (!list) return;
  list.innerHTML = '';
  allPlaces.filter(p => p.category === 'horror').forEach(place => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="popular-card">
        <figure class="card-img">
          <img decoding="async" src="${place.image}" alt="${place.name}" loading="lazy">
        </figure>
        <div class="card-content">
          <h3 class="h3 card-title">${place.name}</h3>
          <p class="card-text">${place.description}</p>
          ${place.story ? `<p class="card-text">${place.story}</p>` : ''}
        </div>
      </div>
    `;
    list.appendChild(li);
  });
}

// used on dedicated horror.html page to show full cards with details links
function populateHorrorPage() {
  const list = document.querySelector('.horror-list');
  if (!list) return;
  list.innerHTML = '';
  allPlaces.filter(p => p.category === 'horror').forEach(place => {
    const li = document.createElement('li');
    li.innerHTML = createPlaceCard(place);
    list.appendChild(li);
  });
}

// booking form logic
const bookingForm = document.getElementById('booking-form');
const itineraryDiv = document.getElementById('itinerary-summary');

bookingForm && bookingForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('user-name').value;
  const email = document.getElementById('user-email').value;
  const dest = document.getElementById('booking-destination').value;
  const days = document.getElementById('booking-duration').value;
  const budget = document.getElementById('booking-budget').value;
  const prefs = Array.from(document.getElementById('booking-preferences').selectedOptions).map(o=>o.value);

  itineraryDiv.innerHTML = `
    <h3>Itinerary Summary</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Destination:</strong> ${dest}</p>
    <p><strong>Duration:</strong> ${days} days</p>
    <p><strong>Budget:</strong> ₹${budget}</p>
    <p><strong>Preferences:</strong> ${prefs.join(', ')}</p>
    <div class="payment-form">
      <input type="text" placeholder="Card Number" id="card-num" />
      <input type="text" placeholder="MM/YY" id="card-exp" />
      <input type="text" placeholder="CVV" id="card-cvv" />
      <button id="pay-btn" class="btn btn-primary">Pay Now</button>
    </div>
  `;
  itineraryDiv.classList.remove('hidden');
  document.getElementById('pay-btn').addEventListener('click', function () {
    const cardNum = document.getElementById('card-num').value.replace(/\s+/g,'');
    if (!/^[0-9]{16}$/.test(cardNum)) {
      alert('Please enter a valid 16-digit card number (prototype).');
      return;
    }
    // simple card type identification
    let type = '';
    if (/^4/.test(cardNum)) type = 'Visa';
    else if (/^6/.test(cardNum)) type = 'RuPay';
    else type = 'Unknown';
    const receiptHTML = `
      <h4>Payment Receipt</h4>
      <p>Card: ${cardNum.replace(/.(?=.{4})/g, '*')}</p>
      <p>Type: ${type}</p>
      <p>Amount: ₹${budget}</p>
      <button id="print-receipt">Print</button>
    `;
    itineraryDiv.innerHTML = receiptHTML;
    document.getElementById('print-receipt').addEventListener('click', () => window.print());
    bookingForm.reset();
  });
});

document.addEventListener('DOMContentLoaded', function () {
  populateHorror();
  displayPackages();
  // attempt to center popular list even if geolocation fails
  updateDestinations(userCoords);

  // haunted-mode toggle button redirects to horror page
  const hauntedToggleBtn = document.getElementById('haunted-toggle');
  if (hauntedToggleBtn) {
    hauntedToggleBtn.addEventListener('click', () => {
      if (window.location.pathname.endsWith('horror.html')) {
        window.location.href = 'index.html';
      } else {
        window.location.href = 'horror.html';
      }
    });
  }

  // handle special pages
  const path = window.location.pathname;
  if (path.endsWith('details.html')) {
    loadDetailsPage();
  } else if (path.endsWith('horror.html')) {
    populateHorrorPage();
  }
});

// ----------- details page helpers ----------
function renderReviews(place) {
  const ul = document.getElementById('reviews-list');
  if (!ul) return;
  ul.innerHTML = '';
  place.reviewsData.forEach(r => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${r.user}</strong> (${r.rating}/5): ${r.comment}`;
    ul.appendChild(li);
  });
}

function handleReviewSubmit(place) {
  const form = document.getElementById('review-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('review-user').value.trim();
    const rating = parseInt(document.getElementById('review-rating').value);
    const comment = document.getElementById('review-comment').value.trim();
    if (!user || !rating || !comment) return;
    place.reviewsData.push({ user, rating, comment });
    renderReviews(place);
    // refresh rating info paragraph if exists
    const ratingPara = document.querySelector('#place-name + p');
    if (ratingPara) {
      const avg2 = (place.reviewsData.reduce((sum,r)=>sum+r.rating,0)/place.reviewsData.length).toFixed(1);
      ratingPara.textContent = `Rating: ${avg2} (${place.reviewsData.length} reviews)`;
    }
    form.reset();
  });
}

function loadDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  const external = params.get('external');
  if (!name) return;
  const decodedName = decodeURIComponent(name);
  let place = allPlaces.find(p => p.name === decodedName);
  if (!place && external) {
    // fetch from wikipedia to create a temporary place object
    place = {
      name: decodedName,
      location: decodedName,
      description: 'Loading description...',
      image: `https://source.unsplash.com/featured/?${encodeURIComponent(decodedName)}`,
      rating: 0,
      reviews: 0,
      reviewsData: []
    };
    // asynchronous fetch to populate description/image
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(decodedName)}`)
      .then(res => res.json())
      .then(data => {
        if (data.extract) {
          place.description = data.extract;
        }
        if (data.thumbnail && data.thumbnail.source) {
          place.image = data.thumbnail.source;
        }
        // update DOM if already filled
        if (document.getElementById('place-description')) {
          document.getElementById('place-description').textContent = place.description;
          const imgEl = document.getElementById('place-img');
          imgEl.src = place.image;
        }
      });
  }
  if (!place) return;
  document.getElementById('place-name').textContent = place.name;
  // average rating display
  const avg = place.reviewsData.length ? (place.reviewsData.reduce((sum,r)=>sum+r.rating,0)/place.reviewsData.length).toFixed(1) : 'N/A';
  const ratingPara = document.createElement('p');
  ratingPara.textContent = `Rating: ${avg} (${place.reviewsData.length} reviews)`;
  document.getElementById('place-name').insertAdjacentElement('afterend', ratingPara);
  const imgEl = document.getElementById('place-img');
  imgEl.src = place.image;
  imgEl.alt = place.name;
  document.getElementById('place-location').textContent = place.location;
  document.getElementById('place-description').textContent = place.description;
  if (place.coordinates && userCoords.lat) {
    const d = getDistanceFromLatLonInKm(userCoords.lat, userCoords.lng, place.coordinates.lat, place.coordinates.lng);
    document.getElementById('place-distance').textContent = `Distance from you: ${d} km`;
  }
  // booking section for specific place
  const bs = document.getElementById('booking-section');
  bs.innerHTML = `
    <h3>Book a trip to ${place.name}</h3>
    <form id="detail-booking-form">
       <input id="detail-user-name" placeholder="Name" required />
       <input id="detail-user-email" type="email" placeholder="Email" required />
       <input id="detail-days" type="number" min="1" placeholder="Days" required />
       <button type="submit">Reserve</button>
    </form>
    <div id="detail-itinerary" class="hidden"></div>
  `;
  const detailForm = document.getElementById('detail-booking-form');
  detailForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const uname = document.getElementById('detail-user-name').value;
    const uemail = document.getElementById('detail-user-email').value;
    const days = document.getElementById('detail-days').value;
    const itinerary = document.getElementById('detail-itinerary');
    itinerary.innerHTML = `<h4>Reservation</h4>
      <p><strong>Name:</strong> ${uname}</p>
      <p><strong>Email:</strong> ${uemail}</p>
      <p><strong>Destination:</strong> ${place.name}</p>
      <p><strong>Duration:</strong> ${days} days</p>
      <div class="payment-form">
        <input type="text" placeholder="Card Number" id="detail-card-num" />
        <input type="text" placeholder="MM/YY" id="detail-card-exp" />
        <input type="text" placeholder="CVV" id="detail-card-cvv" />
        <button id="detail-pay-btn" class="btn btn-primary">Pay Now</button>
      </div>`;
    itinerary.classList.remove('hidden');

    document.getElementById('detail-pay-btn').addEventListener('click', function () {
      const cardNum = document.getElementById('detail-card-num').value.replace(/\s+/g, '');
      if (!/^[0-9]{16}$/.test(cardNum)) {
        alert('Please enter a valid 16-digit card number (prototype).');
        return;
      }
      let type = '';
      if (/^4/.test(cardNum)) type = 'Visa';
      else if (/^6/.test(cardNum)) type = 'RuPay';
      else type = 'Unknown';
      itinerary.innerHTML = `<h4>Payment Receipt</h4>
        <p>Card: ${cardNum.replace(/.(?=.{4})/g, '*')}</p>
        <p>Type: ${type}</p>
        <p>Amount: ₹${days * 1000}</p> <!-- dummy amount per day -->
        <button id="print-receipt-detail">Print</button>
      `;
      document.getElementById('print-receipt-detail').addEventListener('click', () => window.print());
      detailForm.reset();
    });
  });

  // reviews
  renderReviews(place);
  handleReviewSubmit(place);
}

/* Top-10 language translator: English + 9 Indian languages */
(function () {
  const LANGUAGE_KEY = "explora_lang_top10";
  const SUPPORTED_LANGUAGES = [
    { code: "en", label: "English (Default)" },
    { code: "hi", label: "Hindi" },
    { code: "bn", label: "Bengali" },
    { code: "mr", label: "Marathi" },
    { code: "te", label: "Telugu" },
    { code: "ta", label: "Tamil" },
    { code: "gu", label: "Gujarati" },
    { code: "ur", label: "Urdu" },
    { code: "kn", label: "Kannada" },
    { code: "ml", label: "Malayalam" }
  ];

  const TRANSLATIONS = {
    en: {
      hero_title: "Xplora India",
      hero_text: "Your all-in-one adventure planner across India - explore, book, and journey with confidence.",
      discover_place: "Uncover place",
      popular_destination: "Popular destination",
      search_placeholder: "Search for a destination or landmark...",
      categories: "Categories",
      recommendations: "Recommended Destinations",
      hidden_treasures: "Hidden Treasures",
      underrated_title: "Underrated Places You Should Not Miss",
      membership_title: "Membership, Points, and Add Place",
      haunted_page: "Haunted Page",
      back_home: "Back to Home",
      spin_title: "Spin The Horror Wheel",
      spin_subtitle: "Choose a city first. Spin works only when that city has horror places.",
      select_city: "Select city",
      spin_button: "Spin Wheel",
      famous_food: "Famous Food",
      weather_snapshot: "Weather Snapshot",
      reviews: "Reviews",
      review_note: "Login and submit a review to earn points.",
      upgrade_membership: "Upgrade To Explorer Pro (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    hi: {
      hero_title: "Xplora India",
      hero_text: "India ka all-in-one planner - explore karo, book karo, aur confidence se travel karo.",
      discover_place: "Jagah khojo",
      popular_destination: "Lokpriya destination",
      search_placeholder: "Destination ya landmark search karo...",
      categories: "Shreniyan",
      recommendations: "Sujhaye gaye destination",
      hidden_treasures: "Chhipe hue ratan",
      underrated_title: "Underrated jagah jo miss nahi karni chahiye",
      membership_title: "Membership, points aur add place",
      haunted_page: "Haunted Page",
      back_home: "Home par wapas",
      spin_title: "Horror wheel spin karo",
      spin_subtitle: "Pehle city select karo. City me places hone par hi spin hoga.",
      select_city: "City select karo",
      spin_button: "Wheel ghumao",
      famous_food: "Mashhoor khana",
      weather_snapshot: "Mausam snapshot",
      reviews: "Reviews",
      review_note: "Points earn karne ke liye login karke review do.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "Sab",
      category_historical: "Itihaasik",
      category_beaches: "Beach",
      category_hillstations: "Hill station",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    bn: {
      hero_title: "Xplora India",
      hero_text: "India jure ek sathe travel planner - explore, book, ar confidence diye travel korun.",
      discover_place: "Jayga khujun",
      popular_destination: "Jonopriyo destination",
      search_placeholder: "Destination ba landmark khujun...",
      categories: "Bivag",
      recommendations: "Prostabito destination",
      hidden_treasures: "Lukono ratan",
      underrated_title: "Underrated jayga ja miss kora uchit noy",
      membership_title: "Membership, points, ar notun place add",
      haunted_page: "Haunted Page",
      back_home: "Home e phire jan",
      spin_title: "Horror wheel ghuran",
      spin_subtitle: "Age city nin. City te place thaklei spin hobe.",
      select_city: "City nin",
      spin_button: "Wheel ghuran",
      famous_food: "Bikhyato khabar",
      weather_snapshot: "Abahawa snapshot",
      reviews: "Review",
      review_note: "Point pabar jonno login kore review din.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "Shob",
      category_historical: "Itihashik",
      category_beaches: "Beach",
      category_hillstations: "Hill station",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    mr: {
      hero_title: "Xplora India",
      hero_text: "Sampurna Bharat sathi all-in-one travel planner.",
      discover_place: "Sthale shodha",
      popular_destination: "Lokpriya destination",
      search_placeholder: "Destination kiwa landmark shodha...",
      categories: "Varg",
      recommendations: "Suparshit destination",
      hidden_treasures: "Lapalelya ratna",
      underrated_title: "Underrated sthale je miss karu naka",
      membership_title: "Membership, points ani place add",
      haunted_page: "Haunted Page",
      back_home: "Home var parat ja",
      spin_title: "Horror wheel firava",
      spin_subtitle: "Adhi city niwada. Place asel tarach spin honar.",
      select_city: "City niwada",
      spin_button: "Wheel firava",
      famous_food: "Prasiddha khadya",
      weather_snapshot: "Havaman snapshot",
      reviews: "Review",
      review_note: "Points milavnyasathi login karun review dya.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "Sarv",
      category_historical: "Itihaasik",
      category_beaches: "Beach",
      category_hillstations: "Hill station",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    te: {
      hero_title: "Xplora India",
      hero_text: "India motham travel planner - explore, book mariyu confidence tho travel cheyyandi.",
      discover_place: "Sthalalu kanugonandi",
      popular_destination: "Popular destination",
      search_placeholder: "Destination leka landmark search cheyyandi...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Hidden treasures",
      underrated_title: "Miss cheyyakudani underrated places",
      membership_title: "Membership, points, add place",
      haunted_page: "Haunted Page",
      back_home: "Home ki vellandi",
      spin_title: "Horror wheel spin cheyyandi",
      spin_subtitle: "Munduga city select cheyyandi. Places unte matrame spin avutundi.",
      select_city: "City select cheyyandi",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points kosam login ayyi review ivvandi.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    ta: {
      hero_title: "Xplora India",
      hero_text: "India muzhuvadum oru all-in-one travel planner.",
      discover_place: "Idangal kandupidikkavum",
      popular_destination: "Popular destination",
      search_placeholder: "Destination allathu landmark thedu...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Maraintha rathinangal",
      underrated_title: "Miss panna koodatha underrated places",
      membership_title: "Membership, points, add place",
      haunted_page: "Haunted Page",
      back_home: "Home ku thirumbi",
      spin_title: "Horror wheel spin seyyungal",
      spin_subtitle: "Mudhal city select seyyungal. Place irundhaal mattum spin.",
      select_city: "City select seyyungal",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points kidaikka login pannitu review podungal.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    gu: {
      hero_title: "Xplora India",
      hero_text: "Bharat bhar no all-in-one travel planner.",
      discover_place: "Jagya shodho",
      popular_destination: "Popular destination",
      search_placeholder: "Destination ke landmark shodho...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Hidden treasures",
      underrated_title: "Underrated jagya je miss na karo",
      membership_title: "Membership, points ane place add",
      haunted_page: "Haunted Page",
      back_home: "Home par pacho",
      spin_title: "Horror wheel spin karo",
      spin_subtitle: "Pehla city select karo. Place hoy to j spin thase.",
      select_city: "City select karo",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points mate login kari review aapo.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    ur: {
      hero_title: "Xplora India",
      hero_text: "India ka all-in-one travel planner - explore aur book asani se.",
      discover_place: "Jagah dhoondhein",
      popular_destination: "Popular destination",
      search_placeholder: "Destination ya landmark search karein...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Hidden treasures",
      underrated_title: "Underrated jagah jo miss na karein",
      membership_title: "Membership, points, aur place add",
      haunted_page: "Haunted Page",
      back_home: "Home wapas",
      spin_title: "Horror wheel spin karein",
      spin_subtitle: "Pehle city select karein. Place ho to hi spin hoga.",
      select_city: "City select karein",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points ke liye login karke review dein.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    kn: {
      hero_title: "Xplora India",
      hero_text: "India ge all-in-one travel planner - explore maadi, book maadi.",
      discover_place: "Sthalagalu huduki",
      popular_destination: "Popular destination",
      search_placeholder: "Destination athava landmark huduki...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Hidden treasures",
      underrated_title: "Miss madabarada underrated places",
      membership_title: "Membership, points, add place",
      haunted_page: "Haunted Page",
      back_home: "Home ge hogi",
      spin_title: "Horror wheel spin maadi",
      spin_subtitle: "Mundhe city select maadi. Place iddare matra spin.",
      select_city: "City select maadi",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points ge login maadi review kodi.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    },
    ml: {
      hero_title: "Xplora India",
      hero_text: "India muzhuvan oru all-in-one travel planner.",
      discover_place: "Sthalangal kandethuka",
      popular_destination: "Popular destination",
      search_placeholder: "Destination allenkil landmark search cheyyuka...",
      categories: "Categories",
      recommendations: "Recommended destinations",
      hidden_treasures: "Hidden treasures",
      underrated_title: "Miss cheyyaruthaya underrated places",
      membership_title: "Membership, points, add place",
      haunted_page: "Haunted Page",
      back_home: "Home ilekku",
      spin_title: "Horror wheel spin cheyyuka",
      spin_subtitle: "Aadyam city select cheyyuka. Place undenkil matram spin.",
      select_city: "City select cheyyuka",
      spin_button: "Wheel spin",
      famous_food: "Famous food",
      weather_snapshot: "Weather snapshot",
      reviews: "Reviews",
      review_note: "Points vendi login cheythu review nalkuka.",
      upgrade_membership: "Explorer Pro upgrade (200 points)",
      category_all: "All",
      category_historical: "Historical",
      category_beaches: "Beaches",
      category_hillstations: "Hill Stations",
      category_adventure: "Adventure",
      category_horror: "Horror",
      category_underrated: "Underrated"
    }
  };

  function getStoredLanguage() {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return SUPPORTED_LANGUAGES.some((lang) => lang.code === saved) ? saved : "en";
  }

  function tr(language, key) {
    const pack = TRANSLATIONS[language] || TRANSLATIONS.en;
    return pack[key] || TRANSLATIONS.en[key] || key;
  }

  function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element && typeof value === "string") {
      element.textContent = value;
    }
  }

  function setPlaceholder(selector, value) {
    const element = document.querySelector(selector);
    if (element && typeof value === "string") {
      element.placeholder = value;
    }
  }

  function translateCategoryButtons(language) {
    const map = {
      all: "category_all",
      historical: "category_historical",
      beaches: "category_beaches",
      hillstations: "category_hillstations",
      adventure: "category_adventure",
      horror: "category_horror",
      underrated: "category_underrated"
    };

    document.querySelectorAll(".category-buttons button").forEach((button) => {
      const onclickValue = button.getAttribute("onclick") || "";
      const match = onclickValue.match(/filterByCategory\('([^']+)'\)/);
      if (!match) return;
      const category = match[1];
      const key = map[category];
      if (key) {
        button.textContent = tr(language, key);
      }
    });
  }

  function applyLanguage(language) {
    document.documentElement.lang = language;

    setText(".hero-title", tr(language, "hero_title"));
    setText(".hero-text", tr(language, "hero_text"));
    setText("#destination .section-subtitle", tr(language, "discover_place"));
    setText("#destination .section-title", tr(language, "popular_destination"));
    setText("#categories .section-title", tr(language, "categories"));
    setText("#recommended .section-title", tr(language, "recommendations"));
    setText("#underrated .section-subtitle", tr(language, "hidden_treasures"));
    setText("#underrated .section-title", tr(language, "underrated_title"));
    setText("#membership .section-title", tr(language, "membership_title"));
    setText("#upgrade-membership-btn", tr(language, "upgrade_membership"));

    setPlaceholder("#search-input", tr(language, "search_placeholder"));
    setText("#haunted-toggle", /horror\\.html$/i.test(window.location.pathname) ? tr(language, "back_home") : tr(language, "haunted_page"));

    setText("#spin-wheel-section .h3", tr(language, "spin_title"));
    setText("#spin-wheel-section .section-text", tr(language, "spin_subtitle"));
    setText("#spin-wheel-btn", tr(language, "spin_button"));
    setText("#review-points-note", tr(language, "review_note"));
    setText("#reviews-section h3", tr(language, "reviews"));
    setText("#place-insights .insight-card:nth-child(1) h3", tr(language, "famous_food"));
    setText("#place-insights .insight-card:nth-child(2) h3", tr(language, "weather_snapshot"));

    const citySelect = document.getElementById("horror-city-select");
    if (citySelect && citySelect.options.length > 0) {
      citySelect.options[0].text = tr(language, "select_city");
    }

    translateCategoryButtons(language);
  }

  function ensureLanguageSwitcher() {
    let tools = document.getElementById("global-tools");
    if (!tools) {
      tools = document.createElement("div");
      tools.id = "global-tools";
      tools.innerHTML = "<div class='tools-row'></div><div class='user-meta'></div>";
      document.body.appendChild(tools);
    }

    const row = tools.querySelector(".tools-row") || tools;
    let switcher = document.getElementById("language-switcher");

    if (!switcher) {
      switcher = document.createElement("select");
      switcher.id = "language-switcher";
      row.prepend(switcher);
    }

    switcher.innerHTML = SUPPORTED_LANGUAGES
      .map((lang) => `<option value="${lang.code}">${lang.label}</option>`)
      .join("");

    const language = getStoredLanguage();
    switcher.value = language;

    switcher.addEventListener("change", () => {
      localStorage.setItem(LANGUAGE_KEY, switcher.value);
      applyLanguage(switcher.value);
    });

    applyLanguage(language);
  }

  document.addEventListener("DOMContentLoaded", ensureLanguageSwitcher);
})();
