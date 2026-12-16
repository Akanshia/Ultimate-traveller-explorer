// Authentication Module - LocalStorage based (demo only)
// NOT for production use. Passwords stored in plain text for college project demonstration.

const AUTH_USERS_KEY = 'ute_users';
const AUTH_SESSION_KEY = 'ute_session';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({
    email: user.email,
    name: user.name,
    loginTime: Date.now()
  }));
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function isLoggedIn() {
  return getSession() !== null;
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function getCurrentUser() {
  return getSession();
}

// Validation helpers
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidMobile(mobile) {
  return /^[6-9]\d{9}$/.test(mobile.replace(/\s+/g, ''));
}

// Register
function registerUser(name, email, mobile, password) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: 'Email already registered. Please login.' };
  }
  users.push({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    mobile: mobile.trim(),
    password: password // Demo only - never do this in production
  });
  saveUsers(users);
  return { success: true, message: 'Registration successful! Please login.' };
}

// Login
function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => 
    u.email.toLowerCase() === email.trim().toLowerCase() && 
    u.password === password
  );
  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }
  setSession(user);
  return { success: true, message: 'Login successful!', user };
}

// Logout
function logoutUser() {
  clearSession();
  window.location.href = 'index.html';
}

// Protect pages and show user info
function initAuthUI() {
  const session = getSession();
  if (!session) {
    // Only allow index.html and signup.html without login
    const page = window.location.pathname.split('/').pop() || 'index.html';
    if (page !== 'index.html' && page !== 'signup.html' && page !== '') {
      window.location.href = 'index.html';
    }
    return;
  }

  // Update navbar user info if present
  const userNameEls = document.querySelectorAll('.user-name');
  userNameEls.forEach(el => {
    el.textContent = session.name.split(' ')[0];
  });

  // Logout buttons
  document.querySelectorAll('.btn-logout').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      logoutUser();
    });
  });
}

// Run on load for protected pages
document.addEventListener('DOMContentLoaded', () => {
  initAuthUI();
});
