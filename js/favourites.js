// Favourites Module - per-user LocalStorage

function getFavouritesKey() {
  const session = getSession();
  if (!session) return null;
  return `ute_favs_${session.email}`;
}

function getFavourites() {
  const key = getFavouritesKey();
  if (!key) return [];
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveFavourites(ids) {
  const key = getFavouritesKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(ids));
}

function isFavourite(id) {
  return getFavourites().includes(parseInt(id));
}

function toggleFavourite(id) {
  id = parseInt(id);
  let favs = getFavourites();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
  } else {
    favs.push(id);
  }
  saveFavourites(favs);
  return favs.includes(id);
}

function getFavouriteDestinations() {
  const ids = getFavourites();
  return ids.map(id => getDestinationById(id)).filter(Boolean);
}

// Update all heart buttons on page
function updateFavButtons() {
  document.querySelectorAll('.fav-btn, .btn-fav-detail').forEach(btn => {
    const id = btn.dataset.id;
    if (id && isFavourite(id)) {
      btn.classList.add('active');
      btn.innerHTML = btn.classList.contains('btn-fav-detail') ? '♥ Favourited' : '♥';
    } else if (id) {
      btn.classList.remove('active');
      btn.innerHTML = btn.classList.contains('btn-fav-detail') ? '♡ Add to Favourites' : '♡';
    }
  });
}

// Bind click handlers
function bindFavButtons() {
  document.querySelectorAll('.fav-btn, .btn-fav-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.id;
      if (!id) return;
      const nowFav = toggleFavourite(id);
      if (btn.classList.contains('btn-fav-detail')) {
        btn.classList.toggle('active', nowFav);
        btn.innerHTML = nowFav ? '♥ Favourited' : '♡ Add to Favourites';
      } else {
        btn.classList.toggle('active', nowFav);
        btn.innerHTML = nowFav ? '♥' : '♡';
      }
    });
  });
}
