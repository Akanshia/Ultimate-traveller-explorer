// Search Module

function initSearch() {
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (!input || !suggestions) return;

  let debounceTimer;

  input.addEventListener('focus', () => {
    if (input.value.trim() === '') {
      showTopSuggestions(suggestions);
    }
  });

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim();
      if (q.length === 0) {
        showTopSuggestions(suggestions);
      } else {
        showSearchResults(q, suggestions);
      }
    }, 200);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) {
      suggestions.classList.remove('show');
    }
  });
}

function showTopSuggestions(container) {
  container.innerHTML = '';
  TOP_SUGGESTIONS.forEach(s => {
    const dest = getDestinationById(s.id);
    if (!dest) return;
    container.appendChild(createSuggestionItem(dest));
  });
  container.classList.add('show');
}

function showSearchResults(query, container) {
  const results = searchDestinations(query);
  container.innerHTML = '';
  if (results.length === 0) {
    container.innerHTML = `<div class="suggestion-item" style="justify-content:center;color:#666;">No destinations found for "${query}"</div>`;
  } else {
    results.slice(0, 12).forEach(dest => {
      container.appendChild(createSuggestionItem(dest));
    });
  }
  container.classList.add('show');
}

function createSuggestionItem(dest) {
  const div = document.createElement('div');
  div.className = 'suggestion-item';
  div.innerHTML = `
    <img src="${dest.image}" alt="${dest.name}" onerror="this.src='${PLACEHOLDER_IMAGE}'">
    <div class="info">
      <h4>${dest.name}</h4>
      <span>${dest.city}, ${dest.state}</span>
    </div>
  `;
  div.addEventListener('click', () => {
    window.location.href = `destination.html?id=${dest.id}`;
  });
  return div;
}
