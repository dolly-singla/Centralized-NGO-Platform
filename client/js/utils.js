// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
const initToastContainer = () => {
  if (!document.getElementById('toast-container')) {
    const container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
};

const showToast = (message, type = 'info') => {
  initToastContainer();
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.innerHTML = `<i class="bi bi-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>${message}`;
  container.appendChild(toast);
  setTimeout(() => { toast.remove(); }, 3500);
};

// ============================================================
// LOADING STATE
// ============================================================
const setLoading = (btn, isLoading, originalText = 'Submit') => {
  if (!btn) return;
  btn.disabled = isLoading;
  btn.innerHTML = isLoading
    ? '<span class="spinner-border spinner-border-sm me-2"></span>Loading...'
    : originalText;
};

// ============================================================
// FORMAT HELPERS
// ============================================================
const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const getProgressPercent = (raised, goal) =>
  Math.min(Math.round((raised / goal) * 100), 100);

const truncate = (str, len = 120) =>
  str && str.length > len ? str.substring(0, len) + '...' : str;

const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

const getDaysLeft = (deadline) => {
  const diff = new Date(deadline) - new Date();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
};

const categoryIcon = (category) => {
  const icons = {
    'Education': '📚', 'Healthcare': '🏥', 'Environment': '🌿',
    'Poverty': '🤝', 'Animal Welfare': '🐾', 'Disaster Relief': '🆘',
    'Human Rights': '⚖️', 'Women Empowerment': '💪', 'Child Welfare': '👶', 'Other': '🌟'
  };
  return icons[category] || '🌟';
};

// ============================================================
// IMAGE PLACEHOLDER
// ============================================================
const getImageSrc = (path) =>
  path ? `http://localhost:5000${path}` : null;

// ============================================================
// FORM VALIDATION
// ============================================================
const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
const validatePassword = (password) => password.length >= 6;

const showFieldError = (fieldId, message) => {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add('is-invalid');
  let errEl = field.parentElement.querySelector('.field-error');
  if (!errEl) {
    errEl = document.createElement('div');
    errEl.className = 'field-error';
    field.parentElement.appendChild(errEl);
  }
  errEl.textContent = message;
};

const clearFieldError = (fieldId) => {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.remove('is-invalid');
  const errEl = field.parentElement.querySelector('.field-error');
  if (errEl) errEl.remove();
};

const clearAllErrors = (formId) => {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  form.querySelectorAll('.field-error').forEach(el => el.remove());
};

// ============================================================
// URL PARAM HELPERS
// ============================================================
const getUrlParam = (param) => new URLSearchParams(window.location.search).get(param);

// ============================================================
// EMPTY STATE RENDER
// ============================================================
const renderEmpty = (container, icon, message, sub = '') => {
  container.innerHTML = `
    <div class="text-center py-5">
      <div style="font-size:3.5rem;margin-bottom:1rem;">${icon}</div>
      <h5 class="text-muted">${message}</h5>
      ${sub ? `<p class="text-muted small">${sub}</p>` : ''}
    </div>`;
};
