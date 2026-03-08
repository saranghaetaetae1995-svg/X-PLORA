'use strict';

(function () {
  if (typeof allPlaces === 'undefined') return;

  const STORAGE = {
    users: 'explora_users_v2',
    currentUser: 'explora_current_user_v2',
    addedPlaces: 'explora_added_places_v2',
    reviews: 'explora_reviews_v2'
  };

  const MEMBERSHIP_COST = 200;
  const REVIEW_POINTS = 20;

  const appState = {
    category: localStorage.getItem('lastCategory') || 'all',
    homeSearch: '',
    horrorSearch: '',
    horrorCity: '',
    wheelRotation: 0
  };

  const EXTRA_PLACES = [
    {
      id: 'hampi-ruins',
      name: 'Hampi Ruins',
      city: 'Hampi',
      state: 'Karnataka',
      location: 'Hampi, Karnataka, India',
      description: 'UNESCO ruins with giant boulders and old temples.',
      image: 'https://source.unsplash.com/featured/?hampi',
      category: 'historical',
      rating: 4.4,
      coordinates: { lat: 15.335, lng: 76.46 },
      underrated: true,
      foods: ['South Indian Thali', 'Ragi Mudde', 'Filter Coffee'],
      weatherSummary: 'Pleasant from October to February.',
      reviewsData: []
    },
    {
      id: 'majuli-island',
      name: 'Majuli Island',
      city: 'Majuli',
      state: 'Assam',
      location: 'Majuli, Assam, India',
      description: 'A peaceful river island with satra culture.',
      image: 'https://source.unsplash.com/featured/?majuli',
      category: 'adventure',
      rating: 4.2,
      coordinates: { lat: 26.95, lng: 94.2 },
      underrated: true,
      foods: ['Masor Tenga', 'Pitha', 'Xaak Bhaji'],
      weatherSummary: 'Cool and pleasant in winter.',
      reviewsData: []
    },
    {
      id: 'gokarna-beach-town',
      name: 'Gokarna',
      city: 'Gokarna',
      state: 'Karnataka',
      location: 'Gokarna, Karnataka, India',
      description: 'A quieter beach town with scenic cliff trails.',
      image: 'https://source.unsplash.com/featured/?gokarna%20beach',
      category: 'beaches',
      rating: 4.3,
      coordinates: { lat: 14.5479, lng: 74.3188 },
      underrated: true,
      foods: ['Seafood Fry', 'Neer Dosa', 'Filter Coffee'],
      weatherSummary: 'Best in winter and post-monsoon.',
      reviewsData: []
    },
    {
      id: 'agrasen-baoli',
      name: 'Agrasen Ki Baoli',
      city: 'Delhi',
      state: 'Delhi',
      location: 'Delhi, India',
      description: 'Historic stepwell with eerie atmosphere and urban legends.',
      image: 'https://source.unsplash.com/featured/?agrasen%20ki%20baoli',
      category: 'horror',
      rating: 3.8,
      coordinates: { lat: 28.626, lng: 77.2216 },
      foods: ['Paratha', 'Chaat', 'Jalebi'],
      weatherSummary: 'Best in winter and spring.',
      reviewsData: []
    },
    {
      id: 'dow-hill-kurseong',
      name: 'Dow Hill',
      city: 'Kurseong',
      state: 'West Bengal',
      location: 'Kurseong, West Bengal, India',
      description: 'Foggy forested hill area known for ghost stories.',
      image: 'https://source.unsplash.com/featured/?foggy%20forest',
      category: 'horror',
      rating: 3.7,
      coordinates: { lat: 26.8863, lng: 88.2789 },
      foods: ['Momo', 'Thukpa', 'Darjeeling Tea'],
      weatherSummary: 'Cool climate with heavy fog in monsoon and winter.',
      reviewsData: []
    }
  ];

  function parseJSON(value, fallback) {
    try {
      const parsed = JSON.parse(value);
      return parsed == null ? fallback : parsed;
    } catch (_error) {
      return fallback;
    }
  }

  function loadJSON(key, fallback) {
    return parseJSON(localStorage.getItem(key), fallback);
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function slugify(value) {
    return String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function placeId(place) {
    if (!place.id) place.id = slugify(place.name);
    return place.id;
  }

  function ensurePlaceMeta(place) {
    placeId(place);
    if (!place.city) {
      const first = String(place.location || '').split(',')[0] || 'Unknown';
      place.city = first.trim() || 'Unknown';
    }
    if (!place.state) {
      const parts = String(place.location || '').split(',');
      place.state = parts[1] ? parts[1].trim() : 'India';
    }
    if (!place.location) {
      place.location = `${place.city}, ${place.state}, India`;
    }
    if (!Array.isArray(place.reviewsData)) place.reviewsData = [];
    if (!Array.isArray(place.foods) || !place.foods.length) place.foods = ['Local Cuisine'];
    if (!place.weatherSummary) place.weatherSummary = 'Weather varies by season.';
    if (typeof place.underrated === 'undefined') place.underrated = false;
    if (!place.image) place.image = `https://source.unsplash.com/featured/?${encodeURIComponent(place.name || 'travel')}`;
    if (!place.category) place.category = 'historical';
    if (typeof place.rating === 'undefined') place.rating = 4;
  }

  function averageRating(place) {
    const reviews = Array.isArray(place.reviewsData) ? place.reviewsData : [];
    if (!reviews.length) return Number(place.rating || 0);
    return reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) / reviews.length;
  }

  function reviewCount(place) {
    return Array.isArray(place.reviewsData) ? place.reviewsData.length : Number(place.reviews || 0);
  }

  function users() {
    const value = loadJSON(STORAGE.users, []);
    return Array.isArray(value) ? value : [];
  }

  function saveUsers(list) {
    saveJSON(STORAGE.users, list);
  }

  function currentUserId() {
    return localStorage.getItem(STORAGE.currentUser) || '';
  }

  function setCurrentUserId(id) {
    if (id) localStorage.setItem(STORAGE.currentUser, id);
    else localStorage.removeItem(STORAGE.currentUser);
  }

  function currentUser() {
    const id = currentUserId();
    if (!id) return null;
    return users().find((user) => user.id === id) || null;
  }

  function updateUser(userId, updater) {
    const list = users();
    const index = list.findIndex((item) => item.id === userId);
    if (index < 0) return null;
    list[index] = updater({ ...list[index] });
    saveUsers(list);
    return list[index];
  }

  function register(name, email, password, confirm) {
    const list = users();
    const normalized = String(email || '').trim().toLowerCase();
    if (list.some((item) => item.email === normalized)) {
      return { ok: false, message: 'Email already registered.' };
    }
    if (String(password || '').length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters.' };
    }
    if (password !== confirm) {
      return { ok: false, message: 'Passwords do not match.' };
    }
    const user = {
      id: `user-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
      name: String(name || '').trim() || 'Traveler',
      email: normalized,
      password,
      points: 0,
      membership: 'basic',
      rewardedPlaceIds: []
    };
    list.push(user);
    saveUsers(list);
    setCurrentUserId(user.id);
    return { ok: true, message: 'Registration successful.' };
  }

  function login(email, password) {
    const normalized = String(email || '').trim().toLowerCase();
    const user = users().find((item) => item.email === normalized && item.password === password);
    if (!user) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    setCurrentUserId(user.id);
    return { ok: true, message: 'Login successful.' };
  }

  function logout() {
    setCurrentUserId('');
  }

  function ensureDataLoaded() {
    allPlaces.forEach(ensurePlaceMeta);

    ['Konark Sun Temple', 'Ajanta Caves', 'Nainital', 'Sunderbans', 'Ooty'].forEach((name) => {
      const p = allPlaces.find((item) => String(item.name).toLowerCase() === name.toLowerCase());
      if (p) p.underrated = true;
    });

    EXTRA_PLACES.forEach((place) => {
      ensurePlaceMeta(place);
      const exists = allPlaces.some((item) => placeId(item) === placeId(place));
      if (!exists) allPlaces.push(place);
    });

    const addedPlaces = loadJSON(STORAGE.addedPlaces, []);
    if (Array.isArray(addedPlaces)) {
      addedPlaces.forEach((place) => {
        ensurePlaceMeta(place);
        place.communityAdded = true;
        place.underrated = true;
        const exists = allPlaces.some((item) => placeId(item) === placeId(place));
        if (!exists) allPlaces.push(place);
      });
    }

    const savedReviews = loadJSON(STORAGE.reviews, {});
    allPlaces.forEach((place) => {
      const pid = placeId(place);
      if (Array.isArray(savedReviews[pid])) {
        place.reviewsData = savedReviews[pid];
      }
    });
  }

  function persistReviews() {
    const data = {};
    allPlaces.forEach((place) => {
      data[placeId(place)] = Array.isArray(place.reviewsData) ? place.reviewsData : [];
    });
    saveJSON(STORAGE.reviews, data);
  }

  function persistAddedPlaces() {
    const added = allPlaces.filter((place) => place.communityAdded);
    saveJSON(STORAGE.addedPlaces, added);
  }

  function ensureAuthUI() {
    let tools = document.getElementById('global-tools');
    if (!tools) {
      tools = document.createElement('div');
      tools.id = 'global-tools';
      tools.innerHTML = "<div class='tools-row'></div><div class='user-meta'></div>";
      document.body.appendChild(tools);
    }

    const row = tools.querySelector('.tools-row') || tools;
    if (!document.getElementById('auth-open-btn')) {
      const btn = document.createElement('button');
      btn.id = 'auth-open-btn';
      btn.type = 'button';
      btn.textContent = 'Login / Register';
      row.appendChild(btn);
    }

    if (!document.getElementById('auth-logout-btn')) {
      const btn = document.createElement('button');
      btn.id = 'auth-logout-btn';
      btn.type = 'button';
      btn.className = 'logout-btn';
      btn.textContent = 'Logout';
      btn.style.display = 'none';
      row.appendChild(btn);
    }

    if (!document.getElementById('auth-modal')) {
      const modal = document.createElement('div');
      modal.id = 'auth-modal';
      modal.innerHTML = `
        <div class="auth-panel">
          <h3>Account Access</h3>
          <div class="auth-switch">
            <button id="auth-tab-login" class="active" type="button">Login</button>
            <button id="auth-tab-register" type="button">Register</button>
          </div>
          <form id="auth-login-form" class="auth-form">
            <input id="auth-login-email" type="email" placeholder="Email" required>
            <input id="auth-login-password" type="password" placeholder="Password" required>
            <button type="submit">Login</button>
          </form>
          <form id="auth-register-form" class="auth-form" style="display:none">
            <input id="auth-register-name" type="text" placeholder="Name" required>
            <input id="auth-register-email" type="email" placeholder="Email" required>
            <input id="auth-register-password" type="password" placeholder="Password" required>
            <input id="auth-register-confirm" type="password" placeholder="Confirm Password" required>
            <button type="submit">Register</button>
          </form>
          <p id="auth-message" class="auth-message"></p>
          <button id="auth-close-btn" class="auth-close" type="button">Close</button>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  function authMessage(text) {
    const msg = document.getElementById('auth-message');
    if (msg) msg.textContent = text || '';
  }

  function switchAuthTab(tab) {
    const loginForm = document.getElementById('auth-login-form');
    const registerForm = document.getElementById('auth-register-form');
    const loginTab = document.getElementById('auth-tab-login');
    const registerTab = document.getElementById('auth-tab-register');
    if (!loginForm || !registerForm || !loginTab || !registerTab) return;
    const isLogin = tab !== 'register';
    loginForm.style.display = isLogin ? 'grid' : 'none';
    registerForm.style.display = isLogin ? 'none' : 'grid';
    loginTab.classList.toggle('active', isLogin);
    registerTab.classList.toggle('active', !isLogin);
  }

  function openAuthModal(tab) {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.add('active');
    switchAuthTab(tab || 'login');
    authMessage('');
  }

  function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
  }

  function renderUserStatus() {
    const openBtn = document.getElementById('auth-open-btn');
    const logoutBtn = document.getElementById('auth-logout-btn');
    const meta = document.querySelector('#global-tools .user-meta');
    if (!openBtn || !logoutBtn || !meta) return;

    const user = currentUser();
    if (!user) {
      openBtn.textContent = 'Login / Register';
      logoutBtn.style.display = 'none';
      meta.textContent = 'Login to earn review points and unlock Explorer Pro.';
      return;
    }

    openBtn.textContent = user.name;
    logoutBtn.style.display = 'inline-block';
    const plan = user.membership === 'pro' ? 'Explorer Pro' : 'Basic';
    meta.textContent = `Membership: ${plan} | Points: ${user.points}`;
  }

  function setMembershipFeedback(text) {
    const node = document.getElementById('add-place-feedback');
    if (node) node.textContent = text || '';
  }

  function toggleFormDisabled(form, disabled) {
    if (!form) return;
    form.querySelectorAll('input, textarea, select, button').forEach((el) => {
      el.disabled = disabled;
    });
  }

  function updateMembershipPanel(message) {
    const status = document.getElementById('membership-status-text');
    const upgradeBtn = document.getElementById('upgrade-membership-btn');
    const form = document.getElementById('add-place-form');
    if (!status || !upgradeBtn || !form) return;

    const user = currentUser();
    if (!user) {
      status.textContent = 'Login to start earning points from reviews and unlock place creation.';
      toggleFormDisabled(form, true);
      upgradeBtn.disabled = true;
      upgradeBtn.textContent = 'Upgrade To Explorer Pro (200 points)';
      if (message) setMembershipFeedback(message);
      return;
    }

    if (user.membership === 'pro') {
      status.textContent = `${user.name} | Explorer Pro | Points: ${user.points}`;
      toggleFormDisabled(form, false);
      upgradeBtn.disabled = true;
      upgradeBtn.textContent = 'Explorer Pro Active';
      if (message) setMembershipFeedback(message);
      return;
    }

    status.textContent = `${user.name} | Basic membership | Points: ${user.points}`;
    toggleFormDisabled(form, true);
    upgradeBtn.disabled = false;
    upgradeBtn.textContent = 'Upgrade To Explorer Pro (200 points)';
    if (message) setMembershipFeedback(message);
  }

  function fileToDataURL(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  function bindAccountAndMembership() {
    const openBtn = document.getElementById('auth-open-btn');
    const logoutBtn = document.getElementById('auth-logout-btn');
    const closeBtn = document.getElementById('auth-close-btn');
    const loginTab = document.getElementById('auth-tab-login');
    const registerTab = document.getElementById('auth-tab-register');
    const loginForm = document.getElementById('auth-login-form');
    const registerForm = document.getElementById('auth-register-form');
    const modal = document.getElementById('auth-modal');
    const upgradeBtn = document.getElementById('upgrade-membership-btn');
    const addPlaceForm = document.getElementById('add-place-form');

    if (openBtn && openBtn.dataset.bound !== '1') {
      openBtn.dataset.bound = '1';
      openBtn.addEventListener('click', () => openAuthModal('login'));
    }

    logoutBtn && logoutBtn.addEventListener('click', () => {
      logout();
      renderUserStatus();
      updateMembershipPanel();
      updateReviewNote();
    });

    closeBtn && closeBtn.addEventListener('click', closeAuthModal);
    loginTab && loginTab.addEventListener('click', () => switchAuthTab('login'));
    registerTab && registerTab.addEventListener('click', () => switchAuthTab('register'));

    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeAuthModal();
      });
    }

    loginForm && loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = login(
        document.getElementById('auth-login-email').value,
        document.getElementById('auth-login-password').value
      );
      authMessage(result.message);
      if (result.ok) {
        closeAuthModal();
        renderUserStatus();
        updateMembershipPanel();
        updateReviewNote();
      }
    });

    registerForm && registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = register(
        document.getElementById('auth-register-name').value,
        document.getElementById('auth-register-email').value,
        document.getElementById('auth-register-password').value,
        document.getElementById('auth-register-confirm').value
      );
      authMessage(result.message);
      if (result.ok) {
        closeAuthModal();
        renderUserStatus();
        updateMembershipPanel();
        updateReviewNote();
      }
    });

    if (upgradeBtn && upgradeBtn.dataset.bound !== '1') {
      upgradeBtn.dataset.bound = '1';
      upgradeBtn.addEventListener('click', () => {
        const user = currentUser();
        if (!user) {
          openAuthModal('login');
          updateMembershipPanel('Please login first.');
          return;
        }
        if (user.membership === 'pro') {
          updateMembershipPanel();
          return;
        }
        if (user.points < MEMBERSHIP_COST) {
          updateMembershipPanel('Not enough points for upgrade.');
          return;
        }
        updateUser(user.id, (current) => ({
          ...current,
          points: Math.max(0, Number(current.points || 0) - MEMBERSHIP_COST),
          membership: 'pro'
        }));
        renderUserStatus();
        updateMembershipPanel('Membership upgraded to Explorer Pro.');
      });
    }

    if (addPlaceForm && addPlaceForm.dataset.bound !== '1') {
      addPlaceForm.dataset.bound = '1';
      addPlaceForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const user = currentUser();
        if (!user) {
          openAuthModal('login');
          updateMembershipPanel('Please login first.');
          return;
        }
        if (user.membership !== 'pro') {
          updateMembershipPanel('Explorer Pro membership is required to add places.');
          return;
        }

        const name = document.getElementById('new-place-name').value.trim();
        const city = document.getElementById('new-place-city').value.trim();
        const stateName = document.getElementById('new-place-state').value.trim();
        const category = document.getElementById('new-place-category').value.trim();
        const foodsRaw = document.getElementById('new-place-foods').value.trim();
        const weather = document.getElementById('new-place-weather').value.trim();
        const description = document.getElementById('new-place-description').value.trim();
        const imageURL = document.getElementById('new-place-image-url').value.trim();
        const imageFileInput = document.getElementById('new-place-image-file');

        if (!name || !city || !stateName || !category || !description) {
          updateMembershipPanel('Please fill all required fields.');
          return;
        }

        let image = imageURL;
        if (!image && imageFileInput && imageFileInput.files && imageFileInput.files[0]) {
          image = await fileToDataURL(imageFileInput.files[0]);
        }
        if (!image) {
          image = `https://source.unsplash.com/featured/?${encodeURIComponent(name)}`;
        }

        const place = {
          id: `${slugify(name)}-${Date.now()}`,
          name,
          city,
          state: stateName,
          location: `${city}, ${stateName}, India`,
          description,
          image,
          category,
          rating: 4,
          reviewsData: [],
          foods: foodsRaw
            ? foodsRaw
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean)
            : ['Local Cuisine'],
          weatherSummary: weather || 'Weather details will be added soon.',
          underrated: true,
          communityAdded: true
        };

        ensurePlaceMeta(place);
        allPlaces.push(place);
        persistAddedPlaces();
        persistReviews();

        addPlaceForm.reset();
        updateMembershipPanel('Place added successfully.');
        refreshPageLists();
      });
    }
  }

  function sortRecommended(list) {
    return list.slice().sort((a, b) => {
      const aUnd = a.underrated ? 1 : 0;
      const bUnd = b.underrated ? 1 : 0;
      if (bUnd !== aUnd) return bUnd - aUnd;
      const aReviews = reviewCount(a);
      const bReviews = reviewCount(b);
      if (aReviews !== bReviews) return aReviews - bReviews;
      return averageRating(b) - averageRating(a);
    });
  }

  function categoryPlaces(category) {
    if (category === 'all') return allPlaces.slice();
    if (category === 'underrated') return allPlaces.filter((place) => place.underrated);
    return allPlaces.filter((place) => place.category === category);
  }

  function applySearch(list, term) {
    const q = String(term || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter((place) => {
      return (
        String(place.name || '').toLowerCase().includes(q) ||
        String(place.location || '').toLowerCase().includes(q) ||
        String(place.city || '').toLowerCase().includes(q)
      );
    });
  }

  function badgesHTML(place) {
    const badges = [];
    if (place.underrated) badges.push('<span class="place-badge">Underrated</span>');
    if (place.communityAdded) badges.push('<span class="place-badge">Community</span>');
    if (place.category === 'horror') badges.push('<span class="place-badge">Horror</span>');
    return badges.length ? `<div class="place-badges">${badges.join('')}</div>` : '';
  }

  function buildCard(place, includeClick) {
    const avg = averageRating(place).toFixed(1);
    const count = reviewCount(place);
    const distance =
      place.coordinates && userCoords && userCoords.lat
        ? `<span class="distance">(${getDistanceFromLatLonInKm(userCoords.lat, userCoords.lng, place.coordinates.lat, place.coordinates.lng)} km)</span>`
        : '';

    return `
      <div class="popular-card" ${includeClick ? `onclick="showDetailsById('${encodeURIComponent(placeId(place))}')"` : ''}>
        <figure class="card-img">
          <img decoding="async" src="${place.image}" alt="${place.name}" loading="lazy">
        </figure>
        <div class="card-content">
          <div class="card-rating">${avg} <span>(${count} reviews)</span></div>
          <p class="card-subtitle"><a href="#">${place.location}</a>${distance}</p>
          <h3 class="h3 card-title"><a href="#">${place.name}</a></h3>
          <p class="card-text">${place.description}</p>
          ${badgesHTML(place)}
        </div>
      </div>
    `;
  }

  function fillList(node, places, includeClick) {
    if (!node) return;
    node.innerHTML = '';
    places.forEach((place) => {
      const li = document.createElement('li');
      li.innerHTML = buildCard(place, includeClick);
      node.appendChild(li);
    });
  }

  function renderHomeSections() {
    const popularNode = document.querySelector('.popular-list');
    const categoryNode = document.querySelector('.category-list');
    const recommendedNode = document.querySelector('.recommended-list');
    const underratedNode = document.querySelector('.underrated-list');

    if (popularNode) {
      const popular = applySearch(sortRecommended(allPlaces), appState.homeSearch);
      fillList(popularNode, popular, true);
    }

    if (categoryNode) {
      fillList(categoryNode, sortRecommended(categoryPlaces(appState.category)), false);
    }

    if (recommendedNode) {
      let picks = sortRecommended(categoryPlaces(appState.category));
      if (!picks.length) picks = sortRecommended(allPlaces);
      fillList(recommendedNode, picks.slice(0, 9), true);
    }

    if (underratedNode) {
      fillList(underratedNode, sortRecommended(allPlaces.filter((place) => place.underrated)).slice(0, 9), true);
    }

    renderPackages(appState.category);
  }

  function renderPackages(category) {
    const node = document.querySelector('.package-list');
    if (!node) return;

    let source = allPlaces.filter((place) => place.category !== 'horror');
    if (category && category !== 'all') {
      if (category === 'underrated') source = source.filter((place) => place.underrated);
      else source = source.filter((place) => place.category === category);
    }

    source = sortRecommended(source).slice(0, 8);
    if (!source.length) {
      node.innerHTML = '<p class="no-packages">No packages available for this category.</p>';
      return;
    }

    node.innerHTML = '';
    source.forEach((place, index) => {
      const days = 3 + (index % 5);
      const pax = 2 + (index % 4);
      const price = 7000 + index * 1800;
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="package-card">
          <figure class="card-banner"><img src="${place.image}" alt="${place.name}" loading="lazy"></figure>
          <div class="card-content">
            <h3 class="h3 card-title">${place.name} Explorer Package</h3>
            <p class="card-text">${place.description}</p>
            <ul class="card-meta-list">
              <li class="card-meta-item"><div class="meta-box"><p class="text">${days}D</p></div></li>
              <li class="card-meta-item"><div class="meta-box"><p class="text">Pax: ${pax}</p></div></li>
              <li class="card-meta-item"><div class="meta-box"><p class="text">India</p></div></li>
            </ul>
          </div>
          <div class="card-price">
            <div class="wrapper"><p class="reviews">(${120 + index * 35} reviews)</p></div>
            <p class="price">INR ${price}<span>/ per person</span></p>
            <button class="btn btn-secondary" type="button">Book Now</button>
          </div>
        </div>
      `;
      node.appendChild(li);
    });
  }

  function refreshPageLists() {
    if (window.location.pathname.endsWith('horror.html')) {
      populateHorrorPage();
    } else {
      renderHomeSections();
    }
  }

  function replaceSearchHandler(mode) {
    const input = document.getElementById('search-input');
    if (!input || !input.parentNode) return;
    const clone = input.cloneNode(true);
    input.parentNode.replaceChild(clone, input);

    if (mode === 'home') {
      clone.addEventListener('input', (event) => {
        appState.homeSearch = String(event.target.value || '');
        renderHomeSections();
      });
      return;
    }

    if (mode === 'horror') {
      clone.addEventListener('input', (event) => {
        appState.horrorSearch = String(event.target.value || '');
        renderHorrorList();
      });
      return;
    }

    if (mode === 'details') {
      clone.addEventListener('input', (event) => {
        const q = String(event.target.value || '').trim().toLowerCase();
        const list = document.querySelector('.search-results');
        if (!list) return;
        if (!q) {
          list.innerHTML = '';
          return;
        }
        const matches = allPlaces.filter((place) => {
          return (
            String(place.name || '').toLowerCase().includes(q) ||
            String(place.location || '').toLowerCase().includes(q)
          );
        }).slice(0, 6);
        list.innerHTML = '';
        matches.forEach((place) => {
          const li = document.createElement('li');
          li.innerHTML = buildCard(place, true);
          list.appendChild(li);
        });
      });
    }
  }

  window.showDetailsById = function (encodedId) {
    const id = decodeURIComponent(encodedId || '');
    const place = allPlaces.find((item) => placeId(item) === id);
    if (!place) return;
    window.location.href = `details.html?id=${encodeURIComponent(placeId(place))}`;
  };

  showDetails = function (placeName) {
    const place = allPlaces.find((item) => String(item.name) === String(placeName));
    if (place) {
      window.showDetailsById(encodeURIComponent(placeId(place)));
      return;
    }
    const encoded = encodeURIComponent(placeName);
    window.location.href = `details.html?name=${encoded}&external=1`;
  };

  createPlaceCard = function (place, includeClick) {
    ensurePlaceMeta(place);
    return buildCard(place, includeClick !== false);
  };

  filterByCategory = function (category) {
    appState.category = category || 'all';
    localStorage.setItem('lastCategory', appState.category);
    renderHomeSections();
  };

  recommend = function (category) {
    appState.category = category || appState.category;
    renderHomeSections();
  };

  displayPackages = function (category) {
    renderPackages(category || appState.category);
  };

  updateDestinations = function (coords) {
    if (coords && typeof coords.lat !== 'undefined') {
      userCoords = coords;
    }
    renderHomeSections();
  };

  function updateReviewNote() {
    const note = document.getElementById('review-points-note');
    if (!note) return;
    note.textContent = currentUser()
      ? 'Submit a review to earn 20 points for this place.'
      : 'Login and submit a review to earn 20 points.';
  }

  function rewardReview(place) {
    const user = currentUser();
    if (!user) return 'Please login to submit review and earn points.';
    const rewarded = Array.isArray(user.rewardedPlaceIds) ? user.rewardedPlaceIds : [];
    if (rewarded.includes(placeId(place))) {
      return 'Review submitted. Points already credited for this place.';
    }
    updateUser(user.id, (current) => {
      const ids = Array.isArray(current.rewardedPlaceIds) ? current.rewardedPlaceIds : [];
      return { ...current, points: Number(current.points || 0) + REVIEW_POINTS, rewardedPlaceIds: ids.concat(placeId(place)) };
    });
    return 'Review submitted. +20 points added.';
  }

  handleReviewSubmit = function (place) {
    const form = document.getElementById('review-form');
    const feedback = document.getElementById('review-points-feedback');
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';

    const userField = document.getElementById('review-user');
    const user = currentUser();
    if (user && userField) {
      userField.value = user.name;
      userField.readOnly = true;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const activeUser = currentUser();
      if (!activeUser) {
        if (feedback) feedback.textContent = 'Please login to submit review and earn points.';
        openAuthModal('login');
        return;
      }

      const rating = Number(document.getElementById('review-rating').value || 0);
      const comment = document.getElementById('review-comment').value.trim();
      if (!rating || !comment) return;

      place.reviewsData.push({ user: activeUser.name, rating: Math.max(1, Math.min(5, rating)), comment });
      persistReviews();
      renderReviews(place);

      const ratingPara = document.querySelector('#place-name + p');
      if (ratingPara) ratingPara.textContent = `Rating: ${averageRating(place).toFixed(1)} (${reviewCount(place)} reviews)`;

      const msg = rewardReview(place);
      if (feedback) feedback.textContent = msg;
      renderUserStatus();
      updateMembershipPanel();
      updateReviewNote();
      form.reset();
      if (userField) {
        userField.value = activeUser.name;
        userField.readOnly = true;
      }
    });
  };

  function renderFoods(place) {
    const list = document.getElementById('place-food-list');
    if (!list) return;
    list.innerHTML = '';
    (place.foods || ['Local Cuisine']).forEach((food) => {
      const chip = document.createElement('span');
      chip.className = 'food-chip';
      chip.textContent = food;
      list.appendChild(chip);
    });
  }

  function renderWeather(place) {
    const text = document.getElementById('place-weather-text');
    const source = document.getElementById('place-weather-source');
    if (!text || !source) return;

    if (!place.coordinates) {
      text.textContent = place.weatherSummary;
      source.textContent = 'Seasonal weather';
      return;
    }

    text.textContent = 'Loading weather...';
    source.textContent = '';

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.coordinates.lat}&longitude=${place.coordinates.lng}&current_weather=true`)
      .then((res) => res.json())
      .then((data) => {
        if (!data || !data.current_weather) {
          text.textContent = place.weatherSummary;
          source.textContent = 'Seasonal weather';
          return;
        }
        text.textContent = `${data.current_weather.temperature} C, wind ${data.current_weather.windspeed} km/h`;
        source.textContent = 'Live weather';
      })
      .catch(() => {
        text.textContent = place.weatherSummary;
        source.textContent = 'Seasonal weather';
      });
  }

  function bookSection(place) {
    const section = document.getElementById('booking-section');
    if (!section) return;
    section.innerHTML = `
      <h3>Book a trip to ${place.name}</h3>
      <form id="detail-booking-form">
        <input id="detail-user-name" placeholder="Name" required />
        <input id="detail-user-email" type="email" placeholder="Email" required />
        <input id="detail-days" type="number" min="1" placeholder="Days" required />
        <button type="submit">Reserve</button>
      </form>
      <div id="detail-itinerary" class="hidden"></div>
    `;
    const form = document.getElementById('detail-booking-form');
    const itinerary = document.getElementById('detail-itinerary');
    if (!form || !itinerary) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const days = Number(document.getElementById('detail-days').value || 1);
      itinerary.innerHTML = `<h4>Reservation</h4><p><strong>Destination:</strong> ${place.name}</p><p><strong>Duration:</strong> ${days} days</p>`;
      itinerary.classList.remove('hidden');
    });
  }

  loadDetailsPage = function () {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const name = params.get('name');

    let place = null;
    if (id) place = allPlaces.find((item) => placeId(item) === decodeURIComponent(id));
    if (!place && name) {
      const decoded = decodeURIComponent(name);
      place = allPlaces.find((item) => String(item.name).toLowerCase() === decoded.toLowerCase()) || null;
    }
    if (!place) return;

    ensurePlaceMeta(place);
    document.getElementById('place-name').textContent = place.name;
    document.getElementById('place-img').src = place.image;
    document.getElementById('place-img').alt = place.name;
    document.getElementById('place-location').textContent = place.location;
    document.getElementById('place-description').textContent = place.description;

    const avg = averageRating(place).toFixed(1);
    const ratingPara = document.createElement('p');
    ratingPara.textContent = `Rating: ${avg} (${reviewCount(place)} reviews)`;
    document.getElementById('place-name').insertAdjacentElement('afterend', ratingPara);

    if (place.coordinates && userCoords && userCoords.lat) {
      document.getElementById('place-distance').textContent = `Distance from you: ${getDistanceFromLatLonInKm(userCoords.lat, userCoords.lng, place.coordinates.lat, place.coordinates.lng)} km`;
    }

    bookSection(place);
    renderFoods(place);
    renderWeather(place);
    renderReviews(place);
    handleReviewSubmit(place);
    updateReviewNote();
    replaceSearchHandler('details');
  };

  function filteredHorrorPlaces() {
    let places = allPlaces.filter((place) => place.category === 'horror');
    if (appState.horrorCity) places = places.filter((place) => place.city === appState.horrorCity);
    return applySearch(places, appState.horrorSearch);
  }

  function renderHorrorList() {
    const node = document.querySelector('.horror-list');
    if (!node) return;
    const places = filteredHorrorPlaces();
    if (!places.length) {
      node.innerHTML = `<p class="no-packages">${appState.horrorCity ? 'No horror places found in this city.' : 'No matching destinations found.'}</p>`;
      return;
    }
    fillList(node, places, true);
  }

  function renderWheel(places) {
    const wheel = document.getElementById('horror-wheel');
    if (!wheel) return;
    if (!places.length) {
      wheel.style.background = '#3f3f3f';
      wheel.style.transform = 'rotate(0deg)';
      wheel.innerHTML = '<span class="wheel-empty-label">Select city to activate</span>';
      return;
    }

    const colors = ['#6f0707', '#851010', '#5b0909', '#9e1c1c', '#4a0a0a', '#7d1515', '#3d0606'];
    const part = 360 / places.length;
    wheel.style.background = `conic-gradient(${places
      .map((_, index) => `${colors[index % colors.length]} ${index * part}deg ${(index + 1) * part}deg`)
      .join(', ')})`;

    wheel.innerHTML = places
      .map((place, index) => {
        const angle = index * part + part / 2;
        const label = place.name.length > 16 ? `${place.name.slice(0, 16)}...` : place.name;
        return `<span class="wheel-label" style="transform: rotate(${angle}deg) translateY(-132px) rotate(${-angle}deg)">${label}</span>`;
      })
      .join('');
  }

  function updateSpinState() {
    const btn = document.getElementById('spin-wheel-btn');
    if (!btn) return;
    const enabled = !!appState.horrorCity && allPlaces.some((place) => place.category === 'horror' && place.city === appState.horrorCity);
    btn.disabled = !enabled;
  }

  function spinHorrorWheel() {
    const result = document.getElementById('spin-result');
    const wheel = document.getElementById('horror-wheel');
    const cityPlaces = allPlaces.filter((place) => place.category === 'horror' && place.city === appState.horrorCity);
    if (!result || !wheel) return;

    if (!appState.horrorCity || !cityPlaces.length) {
      result.textContent = 'Select a city with available horror places first.';
      updateSpinState();
      return;
    }

    const winnerIndex = Math.floor(Math.random() * cityPlaces.length);
    const winner = cityPlaces[winnerIndex];
    const part = 360 / cityPlaces.length;
    const winnerAngle = winnerIndex * part + part / 2;
    appState.wheelRotation += 2160 + (360 - winnerAngle);
    wheel.style.transform = `rotate(${appState.wheelRotation}deg)`;

    const btn = document.getElementById('spin-wheel-btn');
    if (btn) btn.disabled = true;
    result.textContent = 'Spinning...';

    setTimeout(() => {
      result.innerHTML = `Wheel selected: <strong>${winner.name}</strong>`;
      if (btn) btn.disabled = false;
    }, 4200);
  }

  populateHorrorPage = function () {
    const citySelect = document.getElementById('horror-city-select');
    const spinBtn = document.getElementById('spin-wheel-btn');

    if (citySelect) {
      const cities = Array.from(
        new Set(allPlaces.filter((place) => place.category === 'horror').map((place) => place.city))
      ).sort();
      citySelect.innerHTML = '<option value="">Select city</option>';
      cities.forEach((city) => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
      });

      if (citySelect.dataset.bound !== '1') {
        citySelect.dataset.bound = '1';
        citySelect.addEventListener('change', () => {
          appState.horrorCity = citySelect.value || '';
          renderHorrorList();
          renderWheel(allPlaces.filter((place) => place.category === 'horror' && place.city === appState.horrorCity));
          updateSpinState();
          const result = document.getElementById('spin-result');
          if (result) result.textContent = '';
        });
      }
    }

    if (spinBtn && spinBtn.dataset.bound !== '1') {
      spinBtn.dataset.bound = '1';
      spinBtn.addEventListener('click', spinHorrorWheel);
    }

    replaceSearchHandler('horror');
    renderHorrorList();
    renderWheel(allPlaces.filter((place) => place.category === 'horror' && place.city === appState.horrorCity));
    updateSpinState();
  };

  function init() {
    ensureDataLoaded();
    ensureAuthUI();
    bindAccountAndMembership();
    renderUserStatus();
    updateMembershipPanel();

    const path = window.location.pathname.toLowerCase();
    if (path.endsWith('horror.html')) {
      populateHorrorPage();
      return;
    }

    if (path.endsWith('details.html')) {
      loadDetailsPage();
      return;
    }

    replaceSearchHandler('home');
    renderHomeSections();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
