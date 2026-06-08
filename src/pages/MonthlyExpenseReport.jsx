import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import jsPDF from 'jspdf';

const EXPENSE_CATEGORIES = ['Kitchen', 'Maintenance', 'Utilities', 'Admin', 'Sanitation', 'Transport', 'Medical', 'Electricity'];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.36, ease: 'easeOut' } },
};

const CATEGORY_COLORS = {
  Kitchen:     'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400',
  Maintenance: 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400',
  Utilities:   'bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400',
  Admin:       'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  Sanitation:  'bg-teal-100 text-teal-700 dark:bg-teal-950/30 dark:text-teal-400',
  Transport:   'bg-orange-100 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400',
  Medical:     'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400',
  Electricity: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400',
};

function downloadExpenseReport(filteredExpenses, filterMonth, filterCat, totalCollections, netBalance) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const monthLabel = filterMonth === 'all'
    ? 'All Months'
    : new Date(filterMonth + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const catLabel = filterCat === 'all' ? 'All Categories' : filterCat;
  const totalExp = filteredExpenses.reduce((s, e) => s + e.amount, 0);
  const generatedOn = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const PW = 210; // page width mm
  const ML = 14;  // margin left
  const MR = 14;  // margin right
  const CW = PW - ML - MR; // content width

  // ── Header banner ──────────────────────────────────────────
  doc.setFillColor(0, 105, 92);
  doc.rect(0, 0, PW, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.text('Seva Portal — Monthly Expense Report', ML, 12);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Period: ${monthLabel}   |   Category: ${catLabel}   |   Generated: ${generatedOn}`, ML, 21);

  // ── Summary boxes ──────────────────────────────────────────
  const boxY = 34;
  const boxW = (CW - 9) / 4; // 4 boxes with 3 gaps of 3mm
  const summaryItems = [
    { label: 'Total Collections', value: `INR ${totalCollections.toLocaleString('en-IN')}` },
    { label: 'Filtered Expenses',  value: `INR ${totalExp.toLocaleString('en-IN')}` },
    { label: 'Net Balance',        value: `INR ${Math.abs(netBalance).toLocaleString('en-IN')}` },
    { label: 'Entries',            value: String(filteredExpenses.length) },
  ];
  summaryItems.forEach((item, i) => {
    const x = ML + i * (boxW + 3);
    doc.setFillColor(245, 245, 245);
    doc.setDrawColor(220, 220, 220);
    doc.roundedRect(x, boxY, boxW, 14, 1.5, 1.5, 'FD');
    doc.setFontSize(6.5);
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'normal');
    doc.text(item.label, x + 3, boxY + 5);
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(33, 33, 33);
    doc.text(item.value, x + 3, boxY + 11);
  });

  // ── Table ──────────────────────────────────────────────────
  const cols = [
    { header: '#',           width: 8,  align: 'center' },
    { header: 'Description', width: 57, align: 'left'   },
    { header: 'Category',    width: 26, align: 'left'   },
    { header: 'Date',        width: 22, align: 'left'   },
    { header: 'Logged By',   width: 37, align: 'left'   },
    { header: 'Amount (INR)',width: 32, align: 'right'  },
  ];

  const ROW_H   = 7;
  const HEAD_H  = 8;
  const tableX  = ML;
  let   tableY  = boxY + 20;

  const drawRow = (rowData, y, isHead = false, isEven = false, isFoot = false) => {
    if (isHead) {
      doc.setFillColor(0, 105, 92);
    } else if (isFoot) {
      doc.setFillColor(235, 235, 235);
    } else if (isEven) {
      doc.setFillColor(250, 250, 250);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.rect(tableX, y, CW, isHead ? HEAD_H : ROW_H, 'F');

    // bottom border
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.2);
    doc.line(tableX, y + (isHead ? HEAD_H : ROW_H), tableX + CW, y + (isHead ? HEAD_H : ROW_H));

    doc.setFontSize(isHead ? 7.5 : 7);
    doc.setFont('helvetica', isHead || isFoot ? 'bold' : 'normal');
    doc.setTextColor(isHead ? 255 : 33, isHead ? 255 : 33, isHead ? 255 : 33);

    let cx = tableX;
    rowData.forEach((cell, ci) => {
      const col = cols[ci];
      const textX = col.align === 'right' ? cx + col.width - 2
                  : col.align === 'center' ? cx + col.width / 2
                  : cx + 2;
      const textY = y + (isHead ? HEAD_H : ROW_H) - 2.2;
      const align  = col.align === 'center' ? 'center' : col.align === 'right' ? 'right' : 'left';
      // truncate text that's too long
      const maxW = col.width - 3;
      const text = doc.getStringUnitWidth(String(cell)) * doc.getFontSize() / doc.internal.scaleFactor > maxW
        ? String(cell).slice(0, Math.floor(maxW / (doc.getStringUnitWidth('m') * doc.getFontSize() / doc.internal.scaleFactor))) + '…'
        : String(cell);
      doc.text(text, textX, textY, { align });
      cx += col.width;
    });
  };

  // check if we need a new page
  const needsPage = (y) => {
    if (y + ROW_H > 280) {
      doc.addPage();
      return boxY + 10;
    }
    return y;
  };

  // header row
  drawRow(cols.map(c => c.header), tableY, true);
  tableY += HEAD_H;

  // data rows
  filteredExpenses.forEach((exp, i) => {
    tableY = needsPage(tableY);
    drawRow([
      i + 1,
      exp.description || '—',
      exp.category    || '—',
      exp.date        || '—',
      exp.loggedBy    || '—',
      `${Number(exp.amount).toLocaleString('en-IN')}`,
    ], tableY, false, i % 2 === 1);
    tableY += ROW_H;
  });

  // footer / total row
  tableY = needsPage(tableY);
  drawRow(['', '', '', '', 'TOTAL', totalExp.toLocaleString('en-IN')], tableY, false, false, true);

  // ── Page footer ────────────────────────────────────────────
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(160, 160, 160);
    doc.setFont('helvetica', 'normal');
    doc.text(`Page ${i} of ${pageCount}   |   Seva Portal — Confidential`, ML, 291);
  }

  const fileName = `seva-expenses-${filterMonth === 'all' ? 'all' : filterMonth}${filterCat !== 'all' ? '-' + filterCat.toLowerCase() : ''}.pdf`;
  doc.save(fileName);
}

export default function MonthlyExpenseReport() {
  const { expenses, donations, addExpense, language } = useApp();

  const approvedDonations = donations.filter(d => d.status === 'Approved');
  const totalCollections = approvedDonations.reduce((acc, d) => acc + d.amount, 0);
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netBalance = totalCollections - totalExpenses;

  const [amount, setAmount]       = useState('');
  const [category, setCategory]   = useState('Kitchen');
  const [description, setDescription] = useState('');
  const [successMsg, setSuccessMsg]   = useState('');
  const [showForm, setShowForm]       = useState(false);
  const [filterCat, setFilterCat]     = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');

  const handleExpenseSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0 || !description) return;
    addExpense({ amount, category, description, currency: 'INR' });
    setAmount('');
    setDescription('');
    setCategory('Kitchen');
    setSuccessMsg('Expense logged!');
    setShowForm(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Build distinct year-month options from all expenses
  const monthOptions = [...new Set(
    expenses.map(e => e.date?.slice(0, 7)).filter(Boolean)
  )].sort().reverse();

  const filteredExpenses = expenses.filter(e => {
    const catOk   = filterCat === 'all' || e.category === filterCat;
    const monthOk = filterMonth === 'all' || e.date?.startsWith(filterMonth);
    return catOk && monthOk;
  });

  // Category totals for mini breakdown
  const catTotals = EXPENSE_CATEGORIES.reduce((acc, c) => {
    acc[c] = expenses.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0);
    return acc;
  }, {});
  const topCats = Object.entries(catTotals).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);

  const stats = [
    { label: 'Total Collections', value: `₹${totalCollections.toLocaleString('en-IN')}`, icon: 'payments',               bg: 'bg-emerald-600', sub: `${approvedDonations.length} approved donations` },
    { label: 'Total Expenses',    value: `₹${totalExpenses.toLocaleString('en-IN')}`,    icon: 'receipt_long',            bg: 'bg-red-500',     sub: `${expenses.length} expense entries` },
    { label: 'Net Balance',       value: `₹${Math.abs(netBalance).toLocaleString('en-IN')}`, icon: 'account_balance_wallet', bg: netBalance >= 0 ? 'bg-primary' : 'bg-error', sub: netBalance >= 0 ? 'Institution surplus' : 'Deficit — review needed' },
  ];

  const monthLabel = filterMonth === 'all'
    ? 'All Months'
    : new Date(filterMonth + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />

        <motion.main
          className="flex-1 md:ml-64 px-4 sm:px-6 py-5 w-full"
          initial="initial"
          animate="animate"
          variants={pageVariants}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-3 mb-0.5">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-base">bar_chart</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold font-headline-md text-on-background">
                  Financial Overview
                </h1>
              </div>
              <p className="text-xs text-on-surface-variant ml-11">Track collections, monitor outflow and log expenditures.</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => downloadExpenseReport(filteredExpenses, filterMonth, filterCat, totalCollections, netBalance)}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary font-semibold rounded-xl shadow-sm hover:shadow-md cursor-pointer text-sm shrink-0"
                title={`Download report for ${monthLabel}`}
              >
                <span className="material-symbols-outlined text-sm">download</span>
                <span className="hidden sm:inline">Download PDF</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => setShowForm(v => !v)}
                className="flex items-center gap-2 px-4 py-2.5 bg-error text-on-error font-semibold rounded-xl shadow-sm hover:shadow-md cursor-pointer text-sm shrink-0"
              >
                <span className="material-symbols-outlined text-sm">{showForm ? 'close' : 'add'}</span>
                {showForm ? 'Cancel' : getTranslation(language, 'addExpense')}
              </motion.button>
            </div>
          </motion.div>

          {/* Success toast */}
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">check_circle</span>
              {successMsg}
            </motion.div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -2, transition: { duration: 0.15 } }}
                className={`${s.bg} text-white rounded-2xl p-4 relative overflow-hidden shadow-sm`}
              >
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-white text-base">{s.icon}</span>
                </div>
                <div className="text-2xl font-bold leading-none mb-1">{s.value}</div>
                <div className="text-xs opacity-80">{s.sub}</div>
                <div className="absolute -right-3 -bottom-3 w-14 h-14 rounded-full bg-white/10"></div>
              </motion.div>
            ))}
          </div>

          {/* Inline add-expense form (expandable) */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm mb-5"
            >
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-outline-variant bg-error/5">
                <span className="material-symbols-outlined text-error text-lg">add_shopping_cart</span>
                <h2 className="font-bold text-on-surface text-sm">Log New Expense</h2>
              </div>
              <form onSubmit={handleExpenseSubmit} className="p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Amount (₹)</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-error outline-none text-on-surface"
                      placeholder="e.g. 1500"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">{getTranslation(language, 'expenseCategory')}</label>
                    <select
                      className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-error outline-none text-on-surface"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                    >
                      {EXPENSE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">{getTranslation(language, 'expenseDescription')}</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-error outline-none text-on-surface"
                      placeholder="e.g. Monthly rice purchase"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-2.5 bg-error text-on-error font-semibold rounded-xl shadow-sm hover:shadow-md cursor-pointer text-sm"
                  >
                    {getTranslation(language, 'submitExpense')}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Main content: table + breakdown sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">

            {/* Expense table — takes 3/4 width */}
            <motion.div variants={fadeUp} className="lg:col-span-3 bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="flex flex-col gap-3 px-5 py-3.5 border-b border-outline-variant">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-lg">receipt_long</span>
                    Expense Log
                    <span className="text-xs font-semibold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">{filteredExpenses.length}</span>
                  </h2>
                  {/* Month filter */}
                  <select
                    value={filterMonth}
                    onChange={e => setFilterMonth(e.target.value)}
                    className="px-3 py-1.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-xs text-on-surface outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="all">All Months</option>
                    {monthOptions.map(m => (
                      <option key={m} value={m}>
                        {new Date(m + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Category filter pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                  {['all', 'Kitchen', 'Maintenance', 'Utilities', 'Medical', 'Transport', 'Electricity'].map(c => (
                    <button key={c} onClick={() => setFilterCat(c)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${filterCat === c ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
                    >
                      {c === 'all' ? 'All' : c}
                    </button>
                  ))}
                </div>
              </div>

              {filteredExpenses.length === 0 ? (
                <div className="py-12 flex flex-col items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-3xl opacity-40">receipt_long</span>
                  <p className="text-sm">{filterCat === 'all' ? 'No expenses recorded yet.' : `No ${filterCat} expenses.`}</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                        <th className="px-5 py-3 text-left">Description</th>
                        <th className="px-5 py-3 text-left hidden sm:table-cell">Category</th>
                        <th className="px-5 py-3 text-left hidden lg:table-cell">Logged By</th>
                        <th className="px-5 py-3 text-left hidden md:table-cell">Date</th>
                        <th className="px-5 py-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredExpenses.map((exp, i) => (
                        <motion.tr
                          key={exp.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                          className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                        >
                          <td className="px-5 py-3">
                            <p className="font-semibold text-on-surface text-sm">{exp.description}</p>
                            <p className="text-xs text-on-surface-variant sm:hidden mt-0.5">{exp.category} · {exp.date}</p>
                          </td>
                          <td className="px-5 py-3 hidden sm:table-cell">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[exp.category] || 'bg-surface-container text-on-surface-variant'}`}>
                              {exp.category}
                            </span>
                          </td>
                          <td className="px-5 py-3 hidden lg:table-cell">
                            <span className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                              <span className="material-symbols-outlined text-sm opacity-60">person</span>
                              {exp.loggedBy || '—'}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-on-surface-variant text-xs hidden md:table-cell">{exp.date}</td>
                          <td className="px-5 py-3 text-right font-bold text-red-600 dark:text-red-400">
                            ₹{Number(exp.amount).toLocaleString('en-IN')}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-outline-variant bg-surface-container/30">
                        <td colSpan={4} className="px-5 py-3 text-xs font-bold text-on-surface-variant uppercase tracking-wide hidden sm:table-cell">
                          Total ({filteredExpenses.length} entries{filterMonth !== 'all' ? ` · ${monthLabel}` : ''})
                        </td>
                        <td className="px-5 py-3 text-right font-bold text-red-600 dark:text-red-400 text-sm">
                          ₹{filteredExpenses.reduce((s, e) => s + e.amount, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}
            </motion.div>

            {/* Breakdown sidebar — 1/4 */}
            <motion.div variants={fadeUp} className="space-y-4">
              {/* Category breakdown */}
              <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-outline-variant">
                  <h3 className="font-bold text-on-surface text-sm">Top Categories</h3>
                </div>
                <div className="p-4 space-y-3">
                  {topCats.length === 0 ? (
                    <p className="text-xs text-on-surface-variant text-center py-4">No data yet.</p>
                  ) : (
                    topCats.map(([cat, total]) => {
                      const pct = totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0;
                      return (
                        <div key={cat}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-semibold text-on-surface">{cat}</span>
                            <span className="text-on-surface-variant">{pct}%</span>
                          </div>
                          <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.6, ease: 'easeOut' }}
                              className="h-full bg-primary rounded-full"
                            />
                          </div>
                          <p className="text-[10px] text-on-surface-variant mt-0.5">₹{total.toLocaleString('en-IN')}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Balance health */}
              <div className={`rounded-2xl p-4 border ${netBalance >= 0 ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900' : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`material-symbols-outlined text-lg ${netBalance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {netBalance >= 0 ? 'trending_up' : 'trending_down'}
                  </span>
                  <p className={`text-sm font-bold ${netBalance >= 0 ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'}`}>
                    {netBalance >= 0 ? 'Healthy Balance' : 'Deficit Alert'}
                  </p>
                </div>
                <p className={`text-xs ${netBalance >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                  {netBalance >= 0
                    ? `Institution has ₹${netBalance.toLocaleString('en-IN')} surplus after all expenses.`
                    : `Expenses exceed collections by ₹${Math.abs(netBalance).toLocaleString('en-IN')}.`}
                </p>
              </div>

              {/* Quick download prompt */}
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="material-symbols-outlined text-primary text-lg">picture_as_pdf</span>
                  <p className="text-sm font-bold text-on-surface">Export Report</p>
                </div>
                <p className="text-xs text-on-surface-variant mb-3">
                  Download the current filtered view ({filteredExpenses.length} entries · {filterMonth === 'all' ? 'all months' : monthLabel}) as a PDF.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => downloadExpenseReport(filteredExpenses, filterMonth, filterCat, totalCollections, netBalance)}
                  className="w-full py-2 bg-primary text-on-primary font-semibold rounded-xl text-xs cursor-pointer"
                >
                  Download PDF
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
