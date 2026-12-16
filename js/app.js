// Shared App Utilities

// Create a destination card HTML
function createDestCard(dest) {
  const isFav = typeof isFavourite === 'function' ? isFavourite(dest.id) : false;
  return `
    <article class="dest-card">
      <div class="img-wrap">
        <img src="${dest.image}" alt="${dest.name}" loading="lazy" onerror="this.src='${PLACEHOLDER_IMAGE}'">
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${dest.id}" title="Add to Favourites">${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="content">
        <div class="meta">
          <span class="badge state">${dest.state}</span>
          <span class="badge">${dest.categories[0] || ''}</span>
        </div>
        <h3>${dest.name}</h3>
        <p>${dest.shortDescription}</p>
        <div class="actions">
          <a href="destination.html?id=${dest.id}" class="btn-explore">Explore More</a>
        </div>
      </div>
    </article>
  `;
}

// Create state card
function createStateCard(state) {
  const img = getStateImage(state.name);
  return `
    <a href="explore.html?state=${encodeURIComponent(state.name)}" class="state-card">
      <div class="img-wrap">
        <img src="${img}" alt="${state.name}" loading="lazy" onerror="this.src='${PLACEHOLDER_IMAGE}'">
        <div class="overlay"><h3>${state.name}</h3></div>
      </div>
      <div class="body">
        <span class="count">${state.count} Destination${state.count !== 1 ? 's' : ''}</span>
        <p>Discover the best places to visit in ${state.name}.</p>
      </div>
    </a>
  `;
}

// Mobile nav toggle
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }
}

// Back to top
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Get URL parameter
function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// Init common features
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initBackToTop();
});
