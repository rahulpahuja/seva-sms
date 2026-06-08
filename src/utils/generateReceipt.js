import { jsPDF } from 'jspdf';

export function generateDonationReceipt(donation, donor) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();

  // ── Palette ──────────────────────────────────────────────
  const purple     = [79, 55, 138];   // #4f378a primary
  const lightPurple= [234, 221, 255]; // #eaddff primary-container
  const saffron    = [255, 153, 51];  // #FF9933 seva-saffron
  const dark       = [29, 27, 32];    // #1d1b20 on-surface
  const muted      = [73, 69, 81];    // #494551 on-surface-variant
  const white      = [255, 255, 255];

  // ── Header band ──────────────────────────────────────────
  doc.setFillColor(...purple);
  doc.rect(0, 0, W, 42, 'F');

  // Saffron accent strip
  doc.setFillColor(...saffron);
  doc.rect(0, 42, W, 3, 'F');

  // Logo circle
  doc.setFillColor(...lightPurple);
  doc.circle(20, 21, 10, 'F');
  doc.setTextColor(...purple);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('S', 17.2, 25.5);

  // Title
  doc.setTextColor(...white);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('SevaPortal', 35, 18);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Community Service Hub — Official Donation Receipt', 35, 26);

  // APPROVED badge (top-right) — only when approved
  if (donation.status === 'Approved') {
    doc.setFillColor(16, 185, 129); // emerald
    doc.roundedRect(W - 42, 10, 34, 12, 3, 3, 'F');
    doc.setTextColor(...white);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('✓  APPROVED', W - 39, 18.5);
  } else {
    doc.setFillColor(245, 158, 11); // amber
    doc.roundedRect(W - 42, 10, 34, 12, 3, 3, 'F');
    doc.setTextColor(...white);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('⏳  PENDING', W - 39, 18.5);
  }

  // ── Receipt meta row ─────────────────────────────────────
  doc.setFillColor(...lightPurple);
  doc.rect(0, 45, W, 18, 'F');

  doc.setTextColor(...purple);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('RECEIPT NO', 15, 52);
  doc.text('DATE', 80, 52);
  doc.text('SEVA TYPE', 140, 52);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...dark);
  doc.setFontSize(10);
  doc.text(donation.id, 15, 59);
  doc.text(donation.date, 80, 59);
  doc.text(donation.sevaType, 140, 59);

  // ── Body ─────────────────────────────────────────────────
  let y = 78;

  // Section: Donor details
  doc.setFillColor(248, 242, 250); // surface-container-low
  doc.roundedRect(15, y, W - 30, 32, 3, 3, 'F');
  doc.setDrawColor(...lightPurple);
  doc.setLineWidth(0.5);
  doc.roundedRect(15, y, W - 30, 32, 3, 3, 'S');

  // Left accent bar
  doc.setFillColor(...purple);
  doc.roundedRect(15, y, 3, 32, 1, 1, 'F');

  doc.setTextColor(...muted);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('DONOR', 25, y + 9);
  doc.text('EMAIL', 25, y + 20);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.text(donor.name || 'N/A', 65, y + 9);
  doc.setFontSize(10);
  doc.text(donor.email || 'N/A', 65, y + 20);

  // Joined date (right side)
  doc.setTextColor(...muted);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('MEMBER SINCE', W - 70, y + 9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...dark);
  doc.setFontSize(10);
  doc.text(donor.joinedDate || '—', W - 70, y + 20);

  y += 42;

  // Section: Amount
  doc.setFillColor(...purple);
  doc.roundedRect(15, y, W - 30, 28, 3, 3, 'F');

  doc.setTextColor(...lightPurple);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('DONATION AMOUNT', 25, y + 11);

  doc.setTextColor(...white);
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text(`Rs. ${parseFloat(donation.amount).toLocaleString('en-IN')}`, 25, y + 23);

  // Seva hours note
  const hrs = Math.max(2, Math.floor(donation.amount / 1000));
  doc.setTextColor(...lightPurple);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  if (donation.status === 'Approved') {
    doc.text(`+${hrs} seva hours credited to your account`, W - 70, y + 23);
  }

  y += 38;

  // Divider
  doc.setDrawColor(...lightPurple);
  doc.setLineWidth(0.5);
  doc.line(15, y, W - 15, y);
  y += 10;

  // Usage note
  doc.setTextColor(...muted);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('PURPOSE OF DONATION', 15, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const note = `This donation has been recorded for ${donation.sevaType} seva at the institution. Your contribution supports the ongoing community welfare and selfless service initiatives.`;
  const lines = doc.splitTextToSize(note, W - 30);
  doc.text(lines, 15, y);
  y += lines.length * 5 + 8;

  // ── Footer ────────────────────────────────────────────────
  doc.setFillColor(...purple);
  doc.rect(0, 272, W, 25, 'F');

  doc.setFillColor(...saffron);
  doc.rect(0, 269, W, 3, 'F');

  doc.setTextColor(...lightPurple);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('This is a computer-generated receipt and does not require a physical signature.', W / 2, 280, { align: 'center' });
  doc.text('SevaPortal — Dedicated to Selfless Service  |  seva-sms.web.app', W / 2, 287, { align: 'center' });

  doc.save(`Receipt_${donation.id}.pdf`);
}
