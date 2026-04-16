const USERS_KEY = 'bookstoreUsers';
const CURRENT_USER_KEY = 'bookstoreCurrentUser';

function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function getCurrentUser() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function showMessage(el, text, type) {
  el.textContent = text;
  el.className = `message ${type}`;
}

function redirectIfLoggedIn() {
  if (getCurrentUser()) {
    window.location.href = 'bookstore.html';
  }
}

function ensureLoggedIn() {
  if (!getCurrentUser()) {
    window.location.href = 'login.html';
  }
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById('regName').value.trim();
  const email = normalizeEmail(document.getElementById('regEmail').value);
  const password = document.getElementById('regPassword').value;
  const msg = document.getElementById('registerMessage');

  if (!name || !email || !password) {
    showMessage(msg, 'Please fill all fields.', 'error');
    return;
  }

  if (password.length < 6) {
    showMessage(msg, 'Password must be at least 6 characters.', 'error');
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    showMessage(msg, 'Email already registered. Please login.', 'error');
    return;
  }

  users.push({ name, email, password });
  saveUsers(users);
  setCurrentUser({ name, email });
  showMessage(msg, 'Registration successful. Redirecting...', 'success');

  setTimeout(() => {
    window.location.href = 'bookstore.html';
  }, 600);
}

function handleLogin(event) {
  event.preventDefault();

  const email = normalizeEmail(document.getElementById('loginEmail').value);
  const password = document.getElementById('loginPassword').value;
  const msg = document.getElementById('loginMessage');

  if (!email || !password) {
    showMessage(msg, 'Enter email and password.', 'error');
    return;
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    showMessage(msg, 'Invalid credentials.', 'error');
    return;
  }

  setCurrentUser({ name: user.name, email: user.email });
  showMessage(msg, 'Login successful. Redirecting...', 'success');

  setTimeout(() => {
    window.location.href = 'bookstore.html';
  }, 500);
}

function logout() {
  clearCurrentUser();
  window.location.href = 'login.html';
}
