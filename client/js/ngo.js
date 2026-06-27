// ============================================================
// NGO LISTING PAGE
// ============================================================
const renderNGOCard = (ngo) => {
  const logo = ngo.logo ? getImageSrc(ngo.logo) : null;
  return `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="card ngo-card h-100">
        ${logo
          ? `<img src="${logo}" class="card-img-top" alt="${ngo.ngoName}" style="height:180px;object-fit:cover;">`
          : `<div class="ngo-logo-placeholder">${categoryIcon(ngo.category)}</div>`}
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center gap-2 mb-2">
            <span class="badge-category">${ngo.category}</span>
            ${ngo.verified ? '<span class="badge-verified">✓ Verified</span>' : ''}
          </div>
          <h5 class="card-title fw-bold mb-1">${ngo.ngoName}</h5>
          <p class="card-text text-muted small flex-grow-1">${truncate(ngo.description, 100)}</p>
          ${ngo.address ? `<p class="small text-muted mb-2"><i class="bi bi-geo-alt me-1"></i>${ngo.address}</p>` : ''}
          <a href="/pages/ngo-details.html?id=${ngo._id}" class="btn btn-outline-primary btn-sm mt-auto">View Details</a>
        </div>
      </div>
    </div>`;
};

const initNGOListing = async () => {
  const container = document.getElementById('ngos-container');
  if (!container) return;

  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const verifiedFilter = document.getElementById('verified-filter');
  const countEl = document.getElementById('ngo-count');

  const loadNGOs = async () => {
    const params = {};
    if (searchInput?.value.trim()) params.search = searchInput.value.trim();
    if (categoryFilter?.value) params.category = categoryFilter.value;
    if (verifiedFilter?.checked) params.verified = 'true';

    container.innerHTML = '<div class="col-12 text-center py-5"><div class="spinner-border text-primary"></div></div>';

    try {
      const res = await ngoAPI.getAll(params);
      if (countEl) countEl.textContent = `${res.count} NGOs found`;

      if (!res.ngos.length) {
        renderEmpty(container, '🔍', 'No NGOs found', 'Try adjusting your search or filters');
        return;
      }
      container.innerHTML = res.ngos.map(renderNGOCard).join('');
    } catch (err) {
      renderEmpty(container, '⚠️', 'Failed to load NGOs', err.message);
    }
  };

  let debounceTimer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(loadNGOs, 400);
  });
  categoryFilter?.addEventListener('change', loadNGOs);
  verifiedFilter?.addEventListener('change', loadNGOs);

  await loadNGOs();
};

// ============================================================
// NGO DETAIL PAGE
// ============================================================
const initNGODetail = async () => {
  const container = document.getElementById('ngo-detail-container');
  if (!container) return;

  const id = getUrlParam('id');
  if (!id) { container.innerHTML = '<div class="alert alert-danger">NGO ID not found.</div>'; return; }

  try {
    const res = await ngoAPI.getById(id);
    const ngo = res.ngo;
    const campaigns = res.campaigns || [];

    const logo = ngo.logo ? getImageSrc(ngo.logo) : null;

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card p-4 text-center shadow-custom">
            ${logo
              ? `<img src="${logo}" class="rounded-circle mx-auto mb-3" style="width:120px;height:120px;object-fit:cover;" alt="${ngo.ngoName}">`
              : `<div class="ngo-logo-placeholder rounded-circle mx-auto mb-3" style="width:120px;height:120px;font-size:3rem;">${categoryIcon(ngo.category)}</div>`}
            <h4 class="fw-bold">${ngo.ngoName}</h4>
            <div class="mb-2">
              <span class="badge-category me-1">${ngo.category}</span>
              ${ngo.verified ? '<span class="badge-verified">✓ Verified</span>' : '<span class="badge bg-secondary">Unverified</span>'}
            </div>
            <hr>
            <div class="text-start small">
              <p><strong>Reg. No:</strong> ${ngo.registrationNumber}</p>
              ${ngo.address ? `<p><i class="bi bi-geo-alt me-1 text-primary"></i>${ngo.address}</p>` : ''}
              ${ngo.website ? `<p><i class="bi bi-globe me-1 text-primary"></i><a href="${ngo.website}" target="_blank">${ngo.website}</a></p>` : ''}
              <p><i class="bi bi-calendar me-1 text-primary"></i>Since ${formatDate(ngo.createdAt)}</p>
            </div>
          </div>
        </div>
        <div class="col-lg-8">
          <div class="card p-4 shadow-custom mb-4">
            <h5 class="fw-bold mb-3">About ${ngo.ngoName}</h5>
            <p class="text-muted">${ngo.description}</p>
          </div>
          <div class="card p-4 shadow-custom">
            <h5 class="fw-bold mb-3">Active Campaigns (${campaigns.length})</h5>
            <div id="ngo-campaigns">
              ${campaigns.length
                ? campaigns.map(c => `
                  <div class="d-flex align-items-center gap-3 mb-3 p-3 bg-light rounded">
                    <div class="flex-grow-1">
                      <h6 class="fw-bold mb-1">${c.title}</h6>
                      <div class="progress mb-1" style="height:6px;">
                        <div class="progress-bar" style="width:${getProgressPercent(c.raisedAmount, c.goalAmount)}%"></div>
                      </div>
                      <small class="text-muted">${formatCurrency(c.raisedAmount)} raised of ${formatCurrency(c.goalAmount)}</small>
                    </div>
                    <a href="/pages/campaign-details.html?id=${c._id}" class="btn btn-sm btn-primary">Donate</a>
                  </div>`).join('')
                : '<p class="text-muted">No active campaigns.</p>'}
            </div>
          </div>
        </div>
      </div>`;
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
  }
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initNGOListing();
  initNGODetail();
});
