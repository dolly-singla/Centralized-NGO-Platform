// ============================================================
// SIDEBAR NAVIGATION
// ============================================================
const initSidebar = () => {
  const links = document.querySelectorAll('.sidebar-nav .nav-link[data-panel]');
  const panels = document.querySelectorAll('.dash-panel');

  const activatePanel = (panelId) => {
    panels.forEach(p => p.classList.remove('active'));
    links.forEach(l => l.classList.remove('active'));
    const target = document.getElementById(panelId);
    const link = document.querySelector(`[data-panel="${panelId}"]`);
    if (target) target.classList.add('active');
    if (link) link.classList.add('active');
    const header = document.getElementById('panel-title');
    if (header) header.textContent = link?.dataset.title || '';
  };

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activatePanel(link.dataset.panel);
      closeMobileSidebar();
    });
  });

  // Activate first panel by default
  if (links.length) activatePanel(links[0].dataset.panel);

  // Mobile sidebar toggle
  const toggleBtn = document.getElementById('sidebar-toggle');
  const overlay = document.getElementById('sidebar-overlay');
  const sidebar = document.querySelector('.sidebar');

  toggleBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    overlay?.classList.toggle('show');
  });

  overlay?.addEventListener('click', closeMobileSidebar);

  function closeMobileSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('show');
  }
};

// ============================================================
// POPULATE SIDEBAR USER INFO
// ============================================================
const populateSidebarUser = () => {
  const user = getUser();
  if (!user) return;
  const nameEl = document.getElementById('sidebar-user-name');
  const roleEl = document.getElementById('sidebar-user-role');
  const avatarEl = document.getElementById('sidebar-avatar');
  if (nameEl) nameEl.textContent = user.name;
  if (roleEl) roleEl.textContent = user.role;
  if (avatarEl) avatarEl.textContent = getInitials(user.name);
};

// ============================================================
// DONOR DASHBOARD
// ============================================================
const initDonorDashboard = async () => {
  if (!document.getElementById('donor-dashboard')) return;
  if (!requireAuth('donor')) return;

  populateSidebarUser();

  try {
    const [historyRes, favsRes] = await Promise.all([
      donationAPI.getHistory(),
      donationAPI.getFavourites()
    ]);

    // Stats
    const totalDonated = historyRes.donations.reduce((s, d) => s + d.amount, 0);
    document.getElementById('stat-total-donated').textContent = formatCurrency(totalDonated);
    document.getElementById('stat-donations-count').textContent = historyRes.count;
    document.getElementById('stat-favs-count').textContent = favsRes.count;

    // Donation History
    const historyTable = document.getElementById('donation-history-tbody');
    if (historyRes.donations.length) {
      historyTable.innerHTML = historyRes.donations.map(renderDonationRow).join('');
    } else {
      historyTable.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No donations yet. <a href="/pages/ngos.html">Find an NGO</a> to support.</td></tr>';
    }

    // Favourites
    const favsContainer = document.getElementById('favourites-container');
    if (favsRes.favourites.length) {
      favsContainer.innerHTML = favsRes.favourites.map(f => {
        const ngo = f.ngo;
        return `
          <div class="col-md-6 col-lg-4 mb-3">
            <div class="card p-3 h-100">
              <div class="d-flex align-items-center gap-2 mb-2">
                <span style="font-size:1.5rem;">${categoryIcon(ngo.category)}</span>
                <div class="flex-grow-1">
                  <h6 class="mb-0 fw-bold">${ngo.ngoName}</h6>
                  <small class="text-muted">${ngo.category}</small>
                </div>
                ${ngo.verified ? '<span class="badge-verified">✓</span>' : ''}
              </div>
              <p class="small text-muted">${truncate(ngo.description, 80)}</p>
              <div class="d-flex gap-2 mt-auto">
                <a href="/pages/ngo-details.html?id=${ngo._id}" class="btn btn-sm btn-outline-primary flex-grow-1">View NGO</a>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFavourite('${ngo._id}', this)">
                  <i class="bi bi-heart-fill"></i>
                </button>
              </div>
            </div>
          </div>`;
      }).join('');
    } else {
      renderEmpty(favsContainer, '💖', 'No favourites yet', 'Browse NGOs and add them to your favourites');
    }
  } catch (err) {
    showToast('Failed to load dashboard: ' + err.message, 'error');
  }
};

window.removeFavourite = async (ngoId, btn) => {
  btn.disabled = true;
  try {
    await donationAPI.toggleFavourite(ngoId);
    btn.closest('.col-md-6').remove();
    showToast('Removed from favourites', 'info');
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
  }
};

// ============================================================
// NGO DASHBOARD
// ============================================================
const initNGODashboard = async () => {
  if (!document.getElementById('ngo-dashboard')) return;
  if (!requireAuth('ngo')) return;

  populateSidebarUser();

  let ngoProfile = null;

  const loadDashboard = async () => {
    try {
      const profileRes = await authAPI.getProfile();
      ngoProfile = profileRes.ngoProfile;

      if (!ngoProfile) {
        document.getElementById('no-profile-alert').classList.remove('d-none');
        return;
      }

      document.getElementById('no-profile-alert')?.classList.add('d-none');
      document.getElementById('stat-ngo-name').textContent = ngoProfile.ngoName;
      document.getElementById('stat-ngo-verified').textContent = ngoProfile.verified ? '✓ Verified' : 'Pending';
      document.getElementById('stat-ngo-verified').className = ngoProfile.verified ? 'fw-bold text-success' : 'fw-bold text-warning';

      // Load campaigns
      const campaignRes = await campaignAPI.getAll({ ngoId: ngoProfile._id });
      document.getElementById('stat-campaigns').textContent = campaignRes.count;
      const totalRaised = campaignRes.campaigns.reduce((s, c) => s + c.raisedAmount, 0);
      document.getElementById('stat-raised').textContent = formatCurrency(totalRaised);

      renderNGOCampaignsTable(campaignRes.campaigns);
    } catch (err) {
      showToast('Failed to load NGO dashboard: ' + err.message, 'error');
    }
  };

  const renderNGOCampaignsTable = (campaigns) => {
    const tbody = document.getElementById('campaigns-tbody');
    if (!tbody) return;
    if (!campaigns.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No campaigns yet. Create your first campaign!</td></tr>';
      return;
    }
    tbody.innerHTML = campaigns.map((c, i) => `
      <tr>
        <td>${i + 1}</td>
        <td class="fw-semibold">${c.title}</td>
        <td>${formatCurrency(c.goalAmount)}</td>
        <td class="text-success fw-semibold">${formatCurrency(c.raisedAmount)}</td>
        <td><span class="badge bg-${c.status === 'active' ? 'success' : c.status === 'completed' ? 'primary' : 'secondary'}">${c.status}</span></td>
        <td>${formatDate(c.deadline)}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary me-1" onclick="editCampaign('${c._id}')">Edit</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteCampaign('${c._id}')">Delete</button>
        </td>
      </tr>`).join('');
  };

  // Create/Edit campaign modal
  const campaignForm = document.getElementById('campaign-form');
  campaignForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = campaignForm.querySelector('[type="submit"]');
    const campaignId = document.getElementById('campaign-id').value;

    const formData = new FormData();
    formData.append('title', document.getElementById('c-title').value);
    formData.append('description', document.getElementById('c-description').value);
    formData.append('goalAmount', document.getElementById('c-goal').value);
    formData.append('deadline', document.getElementById('c-deadline').value);
    const imgFile = document.getElementById('c-image').files[0];
    if (imgFile) formData.append('image', imgFile);

    setLoading(btn, true, 'Save Campaign');
    try {
      if (campaignId) {
        await campaignAPI.update(campaignId, formData);
        showToast('Campaign updated!', 'success');
      } else {
        await campaignAPI.create(formData);
        showToast('Campaign created!', 'success');
      }
      bootstrap.Modal.getInstance(document.getElementById('campaignModal'))?.hide();
      await loadDashboard();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(btn, false, 'Save Campaign');
    }
  });

  window.editCampaign = async (id) => {
    try {
      const res = await campaignAPI.getById(id);
      const c = res.campaign;
      document.getElementById('campaign-id').value = c._id;
      document.getElementById('c-title').value = c.title;
      document.getElementById('c-description').value = c.description;
      document.getElementById('c-goal').value = c.goalAmount;
      document.getElementById('c-deadline').value = new Date(c.deadline).toISOString().split('T')[0];
      document.getElementById('campaign-modal-title').textContent = 'Edit Campaign';
      new bootstrap.Modal(document.getElementById('campaignModal')).show();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  window.deleteCampaign = async (id) => {
    if (!confirm('Are you sure you want to delete this campaign?')) return;
    try {
      await campaignAPI.delete(id);
      showToast('Campaign deleted', 'success');
      await loadDashboard();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Reset modal on open
  document.getElementById('campaignModal')?.addEventListener('show.bs.modal', () => {
    if (!document.getElementById('campaign-id').value) {
      campaignForm?.reset();
      document.getElementById('campaign-modal-title').textContent = 'Create Campaign';
    }
  });

  // NGO Profile Form
  const profileForm = document.getElementById('ngo-profile-form');
  profileForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = profileForm.querySelector('[type="submit"]');
    const formData = new FormData();
    ['ngoName', 'description', 'category', 'registrationNumber', 'address', 'website'].forEach(f => {
      const el = document.getElementById(`p-${f}`);
      if (el) formData.append(f, el.value);
    });
    const logo = document.getElementById('p-logo').files[0];
    if (logo) formData.append('logo', logo);

    setLoading(btn, true, 'Save Profile');
    try {
      await ngoAPI.updateProfile(formData);
      showToast('Profile updated successfully!', 'success');
      await loadDashboard();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(btn, false, 'Save Profile');
    }
  });

  // Pre-fill profile form
  const prefillProfile = () => {
    if (!ngoProfile) return;
    const fields = { ngoName: 'p-ngoName', description: 'p-description', category: 'p-category', registrationNumber: 'p-registrationNumber', address: 'p-address', website: 'p-website' };
    Object.entries(fields).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) el.value = ngoProfile[key] || '';
    });
  };

  document.querySelector('[data-panel="ngo-profile-panel"]')?.addEventListener('click', () => {
    setTimeout(prefillProfile, 100);
  });

  await loadDashboard();
};

// ============================================================
// ADMIN DASHBOARD
// ============================================================
const initAdminDashboard = async () => {
  if (!document.getElementById('admin-dashboard')) return;
  if (!requireAuth('admin')) return;

  populateSidebarUser();

  const loadStats = async () => {
    try {
      const res = await adminAPI.getDashboard();
      document.getElementById('stat-total-users').textContent = res.stats.totalUsers;
      document.getElementById('stat-total-ngos').textContent = res.stats.totalNGOs;
      document.getElementById('stat-total-campaigns').textContent = res.stats.totalCampaigns;
      document.getElementById('stat-total-donations').textContent = formatCurrency(res.stats.totalDonationAmount);
    } catch (err) {
      showToast('Failed to load stats: ' + err.message, 'error');
    }
  };

  const loadUsers = async () => {
    const tbody = document.getElementById('users-tbody');
    if (!tbody) return;
    try {
      const res = await adminAPI.getUsers();
      if (!res.users.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No users found</td></tr>';
        return;
      }
      tbody.innerHTML = res.users.map((u, i) => `
        <tr>
          <td>${i + 1}</td>
          <td class="fw-semibold">${u.name}</td>
          <td>${u.email}</td>
          <td><span class="badge bg-${u.role === 'admin' ? 'danger' : u.role === 'ngo' ? 'primary' : 'success'}">${u.role}</span></td>
          <td>${u.city || '-'}</td>
          <td>${formatDate(u.createdAt)}</td>
        </tr>`).join('');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const loadNGOs = async () => {
    const tbody = document.getElementById('admin-ngos-tbody');
    if (!tbody) return;
    try {
      const res = await adminAPI.getNGOs();
      if (!res.ngos.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No NGOs found</td></tr>';
        return;
      }
      tbody.innerHTML = res.ngos.map((n, i) => `
        <tr>
          <td>${i + 1}</td>
          <td class="fw-semibold">${n.ngoName}</td>
          <td>${n.category}</td>
          <td>${n.owner?.email || '-'}</td>
          <td>
            <span class="badge bg-${n.verified ? 'success' : 'warning text-dark'}">${n.verified ? 'Verified' : 'Pending'}</span>
          </td>
          <td>
            <button class="btn btn-sm btn-${n.verified ? 'outline-warning' : 'outline-success'} me-1" onclick="adminVerifyNGO('${n._id}', this)">
              ${n.verified ? 'Revoke' : 'Verify'}
            </button>
            <button class="btn btn-sm btn-outline-danger" onclick="adminRemoveNGO('${n._id}', this)">Remove</button>
          </td>
        </tr>`).join('');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const loadCampaigns = async () => {
    const tbody = document.getElementById('admin-campaigns-tbody');
    if (!tbody) return;
    try {
      const res = await adminAPI.getCampaigns();
      if (!res.campaigns.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No campaigns found</td></tr>';
        return;
      }
      tbody.innerHTML = res.campaigns.map((c, i) => `
        <tr>
          <td>${i + 1}</td>
          <td class="fw-semibold">${c.title}</td>
          <td>${c.ngo?.ngoName || '-'}</td>
          <td>${formatCurrency(c.goalAmount)}</td>
          <td>${formatCurrency(c.raisedAmount)}</td>
          <td><span class="badge bg-${c.status === 'active' ? 'success' : 'secondary'}">${c.status}</span></td>
          <td>${formatDate(c.deadline)}</td>
        </tr>`).join('');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  window.adminVerifyNGO = async (id, btn) => {
    btn.disabled = true;
    try {
      const res = await adminAPI.verifyNGO(id);
      showToast(res.message, 'success');
      await loadNGOs();
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false;
    }
  };

  window.adminRemoveNGO = async (id, btn) => {
    if (!confirm('Remove this NGO and all its campaigns? This cannot be undone.')) return;
    btn.disabled = true;
    try {
      await adminAPI.removeNGO(id);
      showToast('NGO removed successfully', 'success');
      await loadNGOs();
      await loadStats();
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false;
    }
  };

  // Load data when sidebar panel clicked
  document.querySelector('[data-panel="admin-users"]')?.addEventListener('click', loadUsers);
  document.querySelector('[data-panel="admin-ngos"]')?.addEventListener('click', loadNGOs);
  document.querySelector('[data-panel="admin-campaigns"]')?.addEventListener('click', loadCampaigns);

  await loadStats();
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initDonorDashboard();
  initNGODashboard();
  initAdminDashboard();

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', () => { clearAuth(); window.location.href = '/index.html'; });
});
