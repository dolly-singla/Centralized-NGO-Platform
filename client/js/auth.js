// ============================================================
// AUTH STATE MANAGEMENT
// ============================================================
const getToken = () => localStorage.getItem('ngo_token');
const getUser = () => {
  const u = localStorage.getItem('ngo_user');
  return u ? JSON.parse(u) : null;
};
const getNGOProfile = () => {
  const p = localStorage.getItem('ngo_profile');
  return p ? JSON.parse(p) : null;
};

const saveAuth = (token, user, ngoProfile = null) => {
  localStorage.setItem('ngo_token', token);
  localStorage.setItem('ngo_user', JSON.stringify(user));
  if (ngoProfile) localStorage.setItem('ngo_profile', JSON.stringify(ngoProfile));
};

const clearAuth = () => {
  localStorage.removeItem('ngo_token');
  localStorage.removeItem('ngo_user');
  localStorage.removeItem('ngo_profile');
};

const isLoggedIn = () => !!getToken();

const requireAuth = (role = null) => {
  if (!isLoggedIn()) {
    window.location.href = '/pages/login.html';
    return false;
  }
  if (role) {
    const user = getUser();
    if (!user || (Array.isArray(role) ? !role.includes(user.role) : user.role !== role)) {
      window.location.href = '/index.html';
      return false;
    }
  }
  return true;
};

const redirectDashboard = () => {
  const user = getUser();
  if (!user) return;
  const routes = {
    admin: '/pages/admin-dashboard.html',
    ngo: '/pages/ngo-dashboard.html',
    donor: '/pages/donor-dashboard.html'
  };
  window.location.href = routes[user.role] || '/index.html';
};

// ============================================================
// NAVBAR AUTH STATE
// ============================================================
const updateNavbar = () => {
  const user = getUser();
  const navAuthBtns = document.getElementById('nav-auth-btns');
  const navUserMenu = document.getElementById('nav-user-menu');
  const navUserName = document.getElementById('nav-user-name');

  if (!navAuthBtns) return;

  if (user) {
    navAuthBtns.classList.add('d-none');
    if (navUserMenu) navUserMenu.classList.remove('d-none');
    if (navUserName) navUserName.textContent = user.name;
  } else {
    navAuthBtns.classList.remove('d-none');
    if (navUserMenu) navUserMenu.classList.add('d-none');
  }
};

const logout = () => {
  clearAuth();
  window.location.href = '/index.html';
};

// ============================================================
// LOGIN FORM HANDLER
// ============================================================
const initLoginForm = () => {
  const form = document.getElementById('login-form');
  if (!form) return;

  if (isLoggedIn()) { redirectDashboard(); return; }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors('login-form');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const btn = form.querySelector('[type="submit"]');

    let valid = true;
    if (!validateEmail(email)) { showFieldError('email', 'Enter a valid email'); valid = false; }
    if (!validatePassword(password)) { showFieldError('password', 'Password must be at least 6 characters'); valid = false; }
    if (!valid) return;

    setLoading(btn, true, 'Login');
    try {
      const res = await authAPI.login({ email, password });
      saveAuth(res.token, res.user, res.ngoProfile);
      showToast('Login successful! Welcome back.', 'success');
      setTimeout(() => redirectDashboard(), 800);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(btn, false, 'Login');
    }
  });
};

// ============================================================
// REGISTER FORM HANDLER
// ============================================================
const initRegisterForm = () => {
  const form = document.getElementById('register-form');
  if (!form) return;

  if (isLoggedIn()) { redirectDashboard(); return; }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors('register-form');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const phone = document.getElementById('phone')?.value.trim();
    const city = document.getElementById('city')?.value.trim();
    const btn = form.querySelector('[type="submit"]');

    let valid = true;
    if (!name) { showFieldError('name', 'Name is required'); valid = false; }
    if (!validateEmail(email)) { showFieldError('email', 'Enter a valid email'); valid = false; }
    if (!validatePassword(password)) { showFieldError('password', 'Password must be at least 6 characters'); valid = false; }
    if (!valid) return;

    setLoading(btn, true, 'Register');
    try {
      const res = await authAPI.register({ name, email, password, role, phone, city });
      saveAuth(res.token, res.user);
      showToast('Registration successful!', 'success');
      setTimeout(() => redirectDashboard(), 800);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(btn, false, 'Register');
    }
  });
};

// ============================================================
// PASSWORD TOGGLE
// ============================================================
const initPasswordToggle = () => {
  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.password-wrapper').querySelector('input');
      if (!input) return;
      const isText = input.type === 'text';
      input.type = isText ? 'password' : 'text';
      btn.innerHTML = `<i class="bi bi-eye${isText ? '' : '-slash'}"></i>`;
    });
  });
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initRegisterForm();
  initPasswordToggle();
  updateNavbar();

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
});
