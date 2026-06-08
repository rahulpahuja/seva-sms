import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { generateDonationReceipt } from '../utils/generateReceipt';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const SEVA_TYPES = ['Building', 'Maintenance', 'Water', 'Food / Langar', 'Cooking', 'Shoe Stall', 'Education', 'Medical'];
const SEVA_CATS  = ['Kitchen / Langar', 'Drinking Water', 'Maintenance', 'Shoe Stall', 'Sanitation', 'Medical'];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, staggerChildren: 0.09 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

export default function AdminDashboard() {
  const {
    currentUser,
    usersList,
    donations,
    expenses,
    notifications,
    approveUser,
    rejectUser,
    approveDonation,
    addDonation,
    addSevaLog,
    addNotification,
    language,
  } = useApp();
  const t = key => getTranslation(language, key);

  const sevadars = usersList.filter(u => u.role === 'sevadar');
  const pendingSevadars = sevadars.filter(u => u.status === 'pending');
  const activeSevadars = sevadars.filter(u => u.status === 'approved');

  const pendingDonations = donations.filter(d => d.status === 'Pending');
  const approvedDonations = donations.filter(d => d.status === 'Approved');

  const totalCollections = approvedDonations.reduce((acc, d) => acc + d.amount, 0);
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);

  const [notifTitle, setNotifTitle] = useState('');
  const [notifDesc, setNotifDesc] = useState('');
  const [notifTarget, setNotifTarget] = useState('all');
  const [notifSuccess, setNotifSuccess] = useState(false);

  // My contributions
  const [donAmount, setDonAmount]   = useState('');
  const [donType, setDonType]       = useState('Building');
  const [donMsg, setDonMsg]         = useState('');
  const [sevaCategory, setSevaCategory] = useState('Kitchen / Langar');
  const [sevaHours, setSevaHours]   = useState('');
  const [sevaDate, setSevaDate]     = useState('');
  const [sevaDesc, setSevaDesc]     = useState('');
  const [sevaMsg, setSevaMsg]       = useState('');

  const myDonations = donations.filter(d => d.sevadarId === currentUser?.id);

  const handleAdminDonation = (e) => {
    e.preventDefault();
    if (!donAmount || parseFloat(donAmount) <= 0) return;
    addDonation({ amount: donAmount, sevaType: donType });
    setDonAmount('');
    setDonMsg('Donation submitted! Pending review.');
    setTimeout(() => setDonMsg(''), 4000);
  };

  const handleAdminSeva = async (e) => {
    e.preventDefault();
    if (!sevaHours || !sevaDate) return;
    await addSevaLog({ category: sevaCategory, hours: sevaHours, date: sevaDate, description: sevaDesc });
    setSevaMsg('Service hours logged successfully!');
    setSevaHours(''); setSevaDate(''); setSevaDesc('');
    setTimeout(() => setSevaMsg(''), 4000);
  };

  const handleNotificationSubmit = (e) => {
    e.preventDefault();
    if (!notifTitle || !notifDesc) return;
    addNotification({ title: notifTitle, description: notifDesc, targetUserId: notifTarget, image: '' });
    setNotifTitle('');
    setNotifDesc('');
    setNotifTarget('all');
    setNotifSuccess(true);
    setTimeout(() => setNotifSuccess(false), 3000);
  };

  const stats = [
    { label: t('approvedSevadars'), value: activeSevadars.length,                        sub: `${pendingSevadars.length} ${t('pending').toLowerCase()}`, icon: 'group',           bg: 'bg-primary'    },
    { label: t('pendingDonations'), value: pendingDonations.length,                       sub: t('awaitingReview'),                                        icon: 'pending_actions', bg: 'bg-amber-500'  },
    { label: t('totalCollections'), value: `₹${totalCollections.toLocaleString('en-IN')}`, sub: t('approvedDonations'),                                    icon: 'payments',        bg: 'bg-emerald-600'},
    { label: t('totalExpenses'),    value: `₹${totalExpenses.toLocaleString('en-IN')}`,    sub: t('outflowRecorded'),                                      icon: 'receipt_long',    bg: 'bg-secondary'  },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />

        <motion.main
          className="flex-1 md:ml-64 px-5 py-6 max-w-7xl mx-auto w-full"
          initial="initial"
          animate="animate"
          variants={pageVariants}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-lg">admin_panel_settings</span>
              </div>
              <h1 className="text-2xl font-bold font-headline-md text-on-background">
                {getTranslation(language, 'adminDashboard')}
              </h1>
            </div>
            <p className="text-sm text-on-surface-variant ml-12">{t('adminDashboardSub')}</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -2, transition: { duration: 0.18 } }}
                className={`${s.bg} text-white rounded-2xl p-4 relative overflow-hidden shadow-sm`}
              >
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-white text-base">{s.icon}</span>
                </div>
                <div className="text-2xl font-bold leading-none mb-1">{s.value}</div>
                <div className="text-xs opacity-80 font-medium">{s.sub}</div>
                <div className="absolute -right-3 -bottom-3 w-14 h-14 rounded-full bg-white/10"></div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left 2-col: Approvals + Donations */}
            <div className="lg:col-span-2 space-y-5">

              {/* Sevadar Approvals */}
              <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
                  <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">how_to_reg</span>
                    {getTranslation(language, 'approvalQueue')}
                  </h2>
                  {pendingSevadars.length > 0 && (
                    <span className="text-xs font-bold bg-error text-on-error px-2 py-0.5 rounded-full">
                      {pendingSevadars.length} {t('pending').toLowerCase()}
                    </span>
                  )}
                </div>

                {pendingSevadars.length === 0 ? (
                  <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-3xl text-emerald-500 opacity-70">check_circle</span>
                    <p className="text-sm">{t('noPendingApprovals')}</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                          <th className="px-5 py-3 text-left">{t('name')}</th>
                          <th className="px-5 py-3 text-left">{t('emailHeader')}</th>
                          <th className="px-5 py-3 text-right">{t('actions')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingSevadars.map((sev, i) => (
                          <motion.tr
                            key={sev.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                          >
                            <td className="px-5 py-3 font-bold text-on-surface">{sev.name}</td>
                            <td className="px-5 py-3 text-on-surface-variant text-xs">{sev.email}</td>
                            <td className="px-5 py-3">
                              <div className="flex justify-end gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => approveUser(sev.id)}
                                  className="px-3 py-1.5 bg-primary text-on-primary font-semibold rounded-lg text-xs cursor-pointer transition-colors hover:bg-primary-container hover:text-on-primary-container"
                                >
                                  {t('approve')}
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => rejectUser(sev.id)}
                                  className="px-3 py-1.5 border border-error text-error hover:bg-error-container hover:text-on-error-container font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                                >
                                  {t('reject')}
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>

              {/* Donation Validation Queue */}
              <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
                  <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber-500 text-lg">payments</span>
                    {t('donationQueue')}
                  </h2>
                  {pendingDonations.length > 0 && (
                    <span className="text-xs font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full">
                      {pendingDonations.length} {t('pending').toLowerCase()}
                    </span>
                  )}
                </div>

                {pendingDonations.length === 0 ? (
                  <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-3xl text-emerald-500 opacity-70">verified</span>
                    <p className="text-sm">{t('allDonationsReviewed')}</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                          <th className="px-5 py-3 text-left">{t('sevadarLabel')}</th>
                          <th className="px-5 py-3 text-left">{t('amount')}</th>
                          <th className="px-5 py-3 text-left">{t('sevaType')}</th>
                          <th className="px-5 py-3 text-right">{t('action')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingDonations.map((don, i) => (
                          <motion.tr
                            key={don.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                          >
                            <td className="px-5 py-3 font-bold text-on-surface">{don.sevadarName}</td>
                            <td className="px-5 py-3 font-bold text-emerald-600 dark:text-emerald-400">
                              ₹{Number(don.amount).toLocaleString('en-IN')}
                            </td>
                            <td className="px-5 py-3">
                              <span className="text-xs bg-primary-container/40 text-on-primary-container px-2.5 py-1 rounded-full font-medium">
                                {don.sevaType}
                              </span>
                            </td>
                            <td className="px-5 py-3 text-right">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => approveDonation(don.id)}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                              >
                                {t('approve')}
                              </motion.button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right 1-col: Notification Dispatcher */}
            <motion.div variants={fadeUp}>
              <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm sticky top-20">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant bg-primary/5 dark:bg-primary/10">
                  <span className="material-symbols-outlined text-primary text-lg">campaign</span>
                  <h2 className="font-bold text-on-surface text-sm">
                    {getTranslation(language, 'notificationCenter')}
                  </h2>
                </div>

                <div className="p-5">
                  {notifSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      {t('alertPublished')}
                    </motion.div>
                  )}

                  <form className="space-y-4" onSubmit={handleNotificationSubmit}>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">{t('alertTitle')}</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        placeholder="e.g. Langar Seva Registration"
                        value={notifTitle}
                        onChange={(e) => setNotifTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">{t('targetAudience')}</label>
                      <select
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        value={notifTarget}
                        onChange={(e) => setNotifTarget(e.target.value)}
                      >
                        <option value="all">{t('allRoles')}</option>
                        <option value="sevadar">{t('sevadarsOnly')}</option>
                        <option value="admin">{t('adminsOnly')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">{t('description')}</label>
                      <textarea
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface resize-none"
                        placeholder="Enter notice details..."
                        rows="4"
                        value={notifDesc}
                        onChange={(e) => setNotifDesc(e.target.value)}
                        required
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-primary text-on-primary font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">send</span>
                      {t('publishAlert')}
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── My Contributions ── */}
          <motion.div variants={fadeUp} className="mt-5">
            <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant bg-seva-saffron/5">
                <span className="material-symbols-outlined text-seva-saffron text-lg">volunteer_activism</span>
                <h2 className="font-bold text-on-surface text-sm">{t('myContributions')}</h2>
                <span className="text-xs text-on-surface-variant ml-1">{t('myContributionsSub')}</span>
              </div>

              <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Donation form */}
                <div>
                  <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wide mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">payments</span>
                    {t('logDonation')}
                  </h3>
                  {donMsg && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-3 py-2 rounded-xl text-xs font-semibold mb-3 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">check_circle</span>{donMsg}
                    </motion.div>
                  )}
                  <form className="grid grid-cols-3 gap-3 items-end" onSubmit={handleAdminDonation}>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('amount')}</label>
                      <input type="number" value={donAmount} onChange={e => setDonAmount(e.target.value)}
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        placeholder="e.g. 5000" required />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('sevaType')}</label>
                      <select value={donType} onChange={e => setDonType(e.target.value)}
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                      >
                        {SEVA_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      className="py-2.5 bg-primary text-on-primary font-semibold rounded-xl text-sm cursor-pointer"
                    >{t('submitDonation')}</motion.button>
                  </form>

                  {/* My donation history */}
                  {myDonations.length > 0 && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="text-on-surface-variant border-b border-outline-variant">
                            <th className="text-left py-2">{t('type')}</th>
                            <th className="text-left py-2">{t('amount')}</th>
                            <th className="text-left py-2">{t('date')}</th>
                            <th className="text-left py-2">{t('statusHeader')}</th>
                            <th className="text-right py-2">{t('receipt')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myDonations.slice(0, 5).map(d => (
                            <tr key={d.id} className="border-b border-outline-variant/50">
                              <td className="py-2 text-on-surface-variant">{d.sevaType}</td>
                              <td className="py-2 font-bold text-emerald-600 dark:text-emerald-400">₹{Number(d.amount).toLocaleString('en-IN')}</td>
                              <td className="py-2 text-on-surface-variant">{d.date}</td>
                              <td className="py-2">
                                <span className={`px-2 py-0.5 rounded-full font-semibold ${d.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'}`}>
                                  {d.status}
                                </span>
                              </td>
                              <td className="py-2 text-right">
                                <button onClick={() => generateDonationReceipt(d, currentUser)}
                                  className="inline-flex items-center gap-1 px-2 py-1 bg-primary-container text-on-primary-container rounded-lg hover:bg-primary hover:text-on-primary transition-colors cursor-pointer font-semibold"
                                >
                                  <span className="material-symbols-outlined text-xs">download</span>PDF
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Service hours form */}
                <div>
                  <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wide mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                    {t('logServiceHours')}
                  </h3>
                  {sevaMsg && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-3 py-2 rounded-xl text-xs font-semibold mb-3 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">check_circle</span>{sevaMsg}
                    </motion.div>
                  )}
                  <form className="space-y-3" onSubmit={handleAdminSeva}>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('category')}</label>
                        <select value={sevaCategory} onChange={e => setSevaCategory(e.target.value)}
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                        >
                          {SEVA_CATS.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('hours')}</label>
                        <input type="number" value={sevaHours} onChange={e => setSevaHours(e.target.value)}
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                          placeholder="e.g. 4" required />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('date')}</label>
                        <input type="date" value={sevaDate} onChange={e => setSevaDate(e.target.value)}
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface" required />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <input type="text" value={sevaDesc} onChange={e => setSevaDesc(e.target.value)}
                        className="flex-1 px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                        placeholder="Brief description (optional)" />
                      <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="px-4 py-2.5 bg-secondary text-on-secondary font-semibold rounded-xl text-sm cursor-pointer shrink-0"
                      >{t('submitSeva')}</motion.button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── User Management: Search + Suspend ── */}
          <UserManagement usersList={usersList} language={language} />
        </motion.main>
      </div>
    </div>
  );
}

function UserManagement({ usersList, language }) {
  const { approveUser, rejectUser } = useApp();
  const t = key => getTranslation(language, key);
  const [search, setSearch] = useState('');
  const [suspendReason, setSuspendReason] = useState({});
  const [reasonInput, setReasonInput] = useState({});

  const handleSuspend = (userId) => {
    const reason = reasonInput[userId]?.trim();
    if (!reason) return;
    rejectUser(userId); // marks as rejected/suspended
    setSuspendReason(prev => ({ ...prev, [userId]: reason }));
    setReasonInput(prev => ({ ...prev, [userId]: '' }));
  };

  const sevadars = usersList.filter(u => u.role === 'sevadar');
  const filtered = sevadars.filter(u =>
    !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-5 bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-outline-variant">
        <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-lg">manage_accounts</span>
          {t('userManagement')}
        </h2>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">search</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('searchByNameEmail')}
            className="pl-9 pr-4 py-2 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface w-64"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant">
          <span className="material-symbols-outlined text-3xl opacity-40">group_off</span>
          <p className="text-sm">{search ? t('noSearchMatch') : t('noUsersFound')}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                <th className="px-5 py-3 text-left">{t('name')}</th>
                <th className="px-5 py-3 text-left hidden sm:table-cell">{t('emailHeader')}</th>
                <th className="px-5 py-3 text-left">{t('statusHeader')}</th>
                <th className="px-5 py-3 text-left hidden md:table-cell">{t('joined')}</th>
                <th className="px-5 py-3 text-right">{t('action')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                >
                  <td className="px-5 py-3 font-bold text-on-surface">{u.name}</td>
                  <td className="px-5 py-3 text-on-surface-variant text-xs hidden sm:table-cell">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      u.status === 'approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
                      : u.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                    }`}>
                      {u.status === 'rejected' ? t('suspended') : u.status === 'approved' ? t('approved') : t('pending')}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-on-surface-variant text-xs hidden md:table-cell">{u.joinedDate}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end items-center gap-2">
                      {u.status === 'rejected' ? (
                        <motion.button
                          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                          onClick={() => approveUser(u.id)}
                          className="px-3 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg text-xs cursor-pointer"
                        >
                          {t('unsuspend')}
                        </motion.button>
                      ) : (
                        <div className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={reasonInput[u.id] || ''}
                            onChange={e => setReasonInput(prev => ({ ...prev, [u.id]: e.target.value }))}
                            placeholder={t('reason')}
                            className="px-2.5 py-1.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-xs outline-none focus:ring-1 focus:ring-error w-28 sm:w-36 text-on-surface"
                          />
                          <motion.button
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                            onClick={() => handleSuspend(u.id)}
                            disabled={!reasonInput[u.id]?.trim()}
                            className="px-3 py-1.5 border border-error text-error hover:bg-error-container hover:text-on-error-container font-semibold rounded-lg text-xs cursor-pointer transition-colors disabled:opacity-40"
                          >
                            {t('suspend')}
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
