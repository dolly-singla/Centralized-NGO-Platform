// Donation-related JS for donor dashboard lives in dashboard.js
// This file exports any shared donation helpers

const renderDonationRow = (d, index) => {
  const campaign = d.campaign;
  const ngo = campaign?.ngo;
  return `
    <tr>
      <td>${index + 1}</td>
      <td>
        <div class="fw-semibold">${campaign?.title || 'Campaign Deleted'}</div>
        <small class="text-muted">${ngo?.ngoName || ''}</small>
      </td>
      <td><span class="fw-bold text-success">${formatCurrency(d.amount)}</span></td>
      <td><span class="badge bg-success">${d.paymentStatus}</span></td>
      <td>${formatDate(d.donatedAt)}</td>
      <td>
        ${campaign?._id
          ? `<a href="/pages/campaign-details.html?id=${campaign._id}" class="btn btn-sm btn-outline-primary">View</a>`
          : '<span class="text-muted small">Deleted</span>'}
      </td>
    </tr>`;
};
