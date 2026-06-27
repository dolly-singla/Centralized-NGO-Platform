// ============================================================
// CAMPAIGN CARD RENDER
// ============================================================
const renderCampaignCard = (c) => {
  const img = c.image ? getImageSrc(c.image) : null;
  const percent = getProgressPercent(c.raisedAmount, c.goalAmount);
  const days = getDaysLeft(c.deadline);
  return `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="card campaign-card h-100">
        ${img
          ? `<img src="${img}" class="card-img-top" alt="${c.title}" style="height:200px;object-fit:cover;">`
          : `<div class="campaign-img-placeholder">🎯</div>`}
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center gap-2 mb-2">
            ${c.ngo?.verified ? '<span class="badge-verified">✓ Verified NGO</span>' : ''}
            <small class="text-muted ms-auto">${days > 0 ? `${days} days left` : 'Ended'}</small>
          </div>
          <h5 class="card-title fw-bold">${c.title}</h5>
          <p class="text-muted small">${truncate(c.description, 90)}</p>
          <div class="mt-auto">
            <div class="progress mb-2">
              <div class="progress-bar" style="width:${percent}%" role="progressbar"></div>
            </div>
            <div class="d-flex justify-content-between small text-muted mb-3">
              <span><strong>${formatCurrency(c.raisedAmount)}</strong> raised</span>
              <span><strong>${percent}%</strong> of ${formatCurrency(c.goalAmount)}</span>
            </div>
            <p class="small text-muted mb-2"><i class="bi bi-building me-1"></i>${c.ngo?.ngoName || 'NGO'}</p>
            <a href="/pages/campaign-details.html?id=${c._id}" class="btn btn-primary w-100 btn-sm">View & Donate</a>
          </div>
        </div>
      </div>
    </div>`;
};

// ============================================================
// CAMPAIGN DETAIL PAGE
// ============================================================
const initCampaignDetail = async () => {
  const container = document.getElementById('campaign-detail-container');
  if (!container) return;

  const id = getUrlParam('id');
  if (!id) { container.innerHTML = '<div class="alert alert-danger">Campaign ID not found.</div>'; return; }

  try {
    const res = await campaignAPI.getById(id);
    const c = res.campaign;
    const percent = getProgressPercent(c.raisedAmount, c.goalAmount);
    const days = getDaysLeft(c.deadline);
    const img = c.image ? getImageSrc(c.image) : null;
    const user = getUser();
    const isDonor = user?.role === 'donor';

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          ${img
            ? `<img src="${img}" class="w-100 rounded-custom mb-4" style="max-height:420px;object-fit:cover;" alt="${c.title}">`
            : `<div class="campaign-img-placeholder rounded-custom mb-4" style="height:300px;font-size:5rem;">🎯</div>`}
          <h2 class="fw-bold">${c.title}</h2>
          <div class="d-flex flex-wrap gap-2 mb-3">
            <span class="badge bg-${c.status === 'active' ? 'success' : 'secondary'}">${c.status}</span>
            ${c.ngo?.verified ? '<span class="badge-verified">✓ Verified NGO</span>' : ''}
          </div>
          <p class="text-muted">${c.description}</p>
          ${c.ngo ? `
            <div class="card p-3 shadow-custom mt-4">
              <h6 class="fw-bold mb-2">About the NGO</h6>
              <div class="d-flex align-items-center gap-2">
                <span style="font-size:1.5rem;">${categoryIcon(c.ngo.category || '')}</span>
                <div>
                  <p class="mb-0 fw-bold">${c.ngo.ngoName}</p>
                  <small class="text-muted">${c.ngo.address || ''}</small>
                </div>
                <a href="/pages/ngo-details.html?id=${c.ngo._id}" class="btn btn-sm btn-outline-primary ms-auto">View NGO</a>
              </div>
            </div>` : ''}
        </div>
        <div class="col-lg-4">
          <div class="card p-4 shadow-custom sticky-top" style="top:80px;">
            <h5 class="fw-bold mb-4">Campaign Progress</h5>
            <div class="text-center mb-4">
              <div class="display-6 fw-bold text-primary">${formatCurrency(c.raisedAmount)}</div>
              <p class="text-muted">raised of ${formatCurrency(c.goalAmount)} goal</p>
              <div class="progress mb-2" style="height:12px;">
                <div class="progress-bar" style="width:${percent}%"></div>
              </div>
              <p class="fw-bold mb-0">${percent}% funded</p>
            </div>
            <div class="d-flex justify-content-around text-center mb-4">
              <div>
                <div class="fw-bold fs-5">${days}</div>
                <small class="text-muted">Days Left</small>
              </div>
              <div class="border-start border-end px-3">
                <div class="fw-bold fs-5">${formatDate(c.deadline)}</div>
                <small class="text-muted">Deadline</small>
              </div>
            </div>
            ${isDonor && c.status === 'active'
              ? `<div id="donation-section">
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Donation Amount (₹)</label>
                    <input type="number" id="donate-amount" class="form-control" placeholder="Enter amount" min="1">
                  </div>
                  <div class="d-flex flex-wrap gap-2 mb-3">
                    ${[100, 500, 1000, 5000].map(a => `<button class="btn btn-sm btn-outline-primary quick-amount" data-amount="${a}">₹${a}</button>`).join('')}
                  </div>
                  <button id="donate-btn" class="btn btn-success w-100 fw-bold py-2">
                    <i class="bi bi-heart-fill me-2"></i>Donate Now
                  </button>
                </div>`
              : !isLoggedIn()
                ? `<a href="/pages/login.html" class="btn btn-primary w-100 fw-bold py-2">Login to Donate</a>`
                : user?.role === 'ngo' || user?.role === 'admin'
                  ? `<div class="alert alert-info small mb-0">Only donors can make donations.</div>`
                  : `<div class="alert alert-warning small mb-0">This campaign is no longer accepting donations.</div>`}
          </div>
        </div>
      </div>`;

    // Quick amount buttons
    document.querySelectorAll('.quick-amount').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('donate-amount').value = btn.dataset.amount;
        document.querySelectorAll('.quick-amount').forEach(b => b.classList.remove('btn-primary'));
        btn.classList.add('btn-primary');
      });
    });

    // Donate button
    const donateBtn = document.getElementById('donate-btn');
    if (donateBtn) {
      donateBtn.addEventListener('click', async () => {
        const amount = Number(document.getElementById('donate-amount').value);
        if (!amount || amount < 1) { showToast('Please enter a valid amount', 'error'); return; }
        setLoading(donateBtn, true, '<i class="bi bi-heart-fill me-2"></i>Donate Now');
        try {
          await donationAPI.donate({ campaignId: id, amount });
          showToast(`Thank you! Your donation of ${formatCurrency(amount)} was successful.`, 'success');
          setTimeout(() => location.reload(), 1500);
        } catch (err) {
          showToast(err.message, 'error');
        } finally {
          setLoading(donateBtn, false, '<i class="bi bi-heart-fill me-2"></i>Donate Now');
        }
      });
    }
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
  }
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initCampaignDetail();
});
