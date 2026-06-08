import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { generateDonationReceipt } from '../utils/generateReceipt';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, staggerChildren: 0.08 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

const SEVA_TYPES = ['Building', 'Maintenance', 'Water', 'Food / Langar', 'Cooking', 'Shoe Stall', 'Education', 'Medical'];
const SEVA_CATEGORIES = ['Kitchen / Langar', 'Drinking Water', 'Maintenance', 'Shoe Stall', 'Sanitation', 'Medical'];

export default function SevadarDashboard() {
  const { currentUser, donations, notifications, addDonation, addSevaLog, language } = useApp();
  const t = key => getTranslation(language, key);

  const sevaHours = currentUser?.sevaHours || 0;
  const visits = currentUser?.visits || 0;
  const donationsCount = currentUser?.donationsCount || 0;

  const myDonations = donations.filter(d => d.sevadarId === currentUser?.id);
  const myNotifications = notifications.filter(
    n => n.targetUserId === 'all' || n.targetUserId === 'sevadar'
  );

  const [amount, setAmount] = useState('');
  const [sevaType, setSevaType] = useState('Building');
  const [successMsg, setSuccessMsg] = useState('');

  const [sevaCategory, setSevaCategory] = useState('Kitchen / Langar');
  const [sevaHoursInput, setSevaHoursInput] = useState('');
  const [sevaDate, setSevaDate] = useState('');
  const [sevaDesc, setSevaDesc] = useState('');
  const [sevaSuccess, setSevaSuccess] = useState(false);

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    addDonation({ amount, sevaType });
    setAmount('');
    setSuccessMsg(t('donationSubmitted'));
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSevaSubmit = async (e) => {
    e.preventDefault();
    if (!sevaHoursInput || !sevaDate) return;
    await addSevaLog({ category: sevaCategory, hours: sevaHoursInput, date: sevaDate, description: sevaDesc });
    setSevaSuccess(true);
    setSevaHoursInput('');
    setSevaDesc('');
    setSevaDate('');
    setTimeout(() => setSevaSuccess(false), 4000);
  };

  const stats = [
    { label: t('sevaHours'),     value: `${sevaHours}h`, sub: t('totalServiceHours'), icon: 'schedule',  bg: 'bg-primary',     iconBg: 'bg-white/20', text: 'text-white' },
    { label: t('visits'),        value: visits,           sub: t('totalVisits'),       icon: 'location_on', bg: 'bg-tertiary',   iconBg: 'bg-white/20', text: 'text-white' },
    { label: t('donationsCount'),value: donationsCount,   sub: t('approvedDonations'), icon: 'payments',    bg: 'bg-emerald-600',iconBg: 'bg-white/20', text: 'text-white' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar onLogSevaClick={() => {
          document.getElementById('log-seva-section')?.scrollIntoView({ behavior: 'smooth' });
        }} />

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
                <span className="material-symbols-outlined text-primary text-lg">volunteer_activism</span>
              </div>
              <h1 className="text-2xl font-bold font-headline-md text-on-background">
                {getTranslation(language, 'sevadarDashboard')}
              </h1>
            </div>
            <p className="text-sm text-on-surface-variant ml-12">
              Welcome back, <span className="font-semibold text-on-surface">{currentUser?.name?.split(' ')[0]}</span>
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -2, transition: { duration: 0.18 } }}
                className={`${s.bg} ${s.text} rounded-2xl p-4 relative overflow-hidden shadow-sm`}
              >
                <div className={`w-9 h-9 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
                  <span className="material-symbols-outlined text-white text-lg">{s.icon}</span>
                </div>
                <div className="text-2xl font-bold leading-none mb-1">{s.value}</div>
                <div className="text-xs opacity-80 font-medium">{s.sub}</div>
                <div className="absolute -right-3 -bottom-3 w-16 h-16 rounded-full bg-white/10"></div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left 2-col: Forms + History */}
            <div className="lg:col-span-2 space-y-5">

              {/* Donation Form */}
              <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant bg-primary/5 dark:bg-primary/10">
                  <span className="material-symbols-outlined text-primary text-lg">payments</span>
                  <h2 className="font-bold text-on-surface text-sm">{t('logDonationSection')}</h2>
                </div>
                <div className="px-5 py-4">
                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      {successMsg}
                    </motion.div>
                  )}
                  <form className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end" onSubmit={handleDonationSubmit}>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('amount')}</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        placeholder="e.g. 5000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">Seva Type</label>
                      <select
                        className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        value={sevaType}
                        onChange={(e) => setSevaType(e.target.value)}
                      >
                        {SEVA_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-2.5 bg-primary text-on-primary font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm"
                    >
                      {t('submitDonation')}
                    </motion.button>
                  </form>
                </div>
              </motion.div>

              {/* Seva Log Form */}
              <motion.div id="log-seva-section" variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant bg-secondary/5 dark:bg-secondary/10">
                  <span className="material-symbols-outlined text-secondary text-lg">volunteer_activism</span>
                  <h2 className="font-bold text-on-surface text-sm">{t('logSevaSection')}</h2>
                </div>
                <div className="px-5 py-4">
                  {sevaSuccess && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      {t('sevaLogged')}
                    </motion.div>
                  )}
                  <form className="space-y-3" onSubmit={handleSevaSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('category')}</label>
                        <select
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                          value={sevaCategory}
                          onChange={(e) => setSevaCategory(e.target.value)}
                        >
                          {SEVA_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('hours')}</label>
                        <input
                          type="number"
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                          placeholder="e.g. 4"
                          value={sevaHoursInput}
                          onChange={(e) => setSevaHoursInput(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">{t('date')}</label>
                        <input
                          type="date"
                          className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                          value={sevaDate}
                          onChange={(e) => setSevaDate(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        className="flex-1 px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary outline-none text-on-surface"
                        placeholder="Brief description (optional)"
                        value={sevaDesc}
                        onChange={(e) => setSevaDesc(e.target.value)}
                      />
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="px-5 py-2.5 bg-secondary text-on-secondary font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm shrink-0"
                      >
                        {t('submitSeva')}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>

              {/* History Table */}
              <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
                  <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-lg">history</span>
                    {getTranslation(language, 'history')}
                  </h2>
                  <span className="text-xs text-on-surface-variant font-medium bg-surface-container px-2.5 py-1 rounded-full">
                    {myDonations.length} entries
                  </span>
                </div>
                {myDonations.length === 0 ? (
                  <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-3xl opacity-40">inbox</span>
                    <p className="text-sm">{t('noHistory')}</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                          <th className="px-5 py-3">{t('amount')}</th>
                          <th className="px-5 py-3">{t('sevaType')}</th>
                          <th className="px-5 py-3">{t('date')}</th>
                          <th className="px-5 py-3">{t('statusHeader')}</th>
                          <th className="px-5 py-3 text-right">{t('receipt')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myDonations.map((don, i) => (
                          <motion.tr
                            key={don.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                          >
                            <td className="px-5 py-3 font-bold text-emerald-600 dark:text-emerald-400">
                              ₹{Number(don.amount).toLocaleString('en-IN')}
                            </td>
                            <td className="px-5 py-3">
                              <span className="text-xs bg-primary-container/40 text-on-primary-container px-2.5 py-1 rounded-full font-medium">
                                {don.sevaType}
                              </span>
                            </td>
                            <td className="px-5 py-3 text-on-surface-variant text-xs">{don.date}</td>
                            <td className="px-5 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                don.status === 'Approved'
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
                                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                              }`}>
                                {don.status === 'Approved' ? '✓ Approved' : '⏳ Pending'}
                              </span>
                            </td>
                            <td className="px-5 py-3 text-right">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => generateDonationReceipt(don, currentUser)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-sm">download</span>
                                PDF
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

            {/* Right 1-col: Notifications */}
            <motion.div variants={fadeUp} className="space-y-5">
              <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm sticky top-20">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant bg-primary/5 dark:bg-primary/10">
                  <div className="relative">
                    <span className="material-symbols-outlined text-primary text-lg">notifications_active</span>
                    {myNotifications.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-error rounded-full text-[8px] text-on-error font-bold flex items-center justify-center">
                        {myNotifications.length}
                      </span>
                    )}
                  </div>
                  <h2 className="font-bold text-on-surface text-sm">Alerts & Notices</h2>
                </div>

                <div className="p-4 space-y-3 max-h-[460px] overflow-y-auto">
                  {myNotifications.length === 0 ? (
                    <div className="py-8 flex flex-col items-center gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-2xl opacity-40">notifications_none</span>
                      <p className="text-xs">No active notices.</p>
                    </div>
                  ) : (
                    myNotifications.map((notif, i) => (
                      <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="rounded-xl border border-outline-variant/60 bg-surface-container/50 overflow-hidden"
                      >
                        <div className="flex items-start gap-3 p-3.5">
                          <div className="w-7 h-7 rounded-lg bg-seva-saffron/15 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="material-symbols-outlined text-seva-saffron text-sm">campaign</span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-on-surface leading-snug mb-1">{notif.title}</p>
                            <p className="text-xs text-on-surface-variant leading-relaxed">{notif.description}</p>
                            <p className="text-[10px] text-primary font-semibold mt-2">
                              {new Date(notif.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Quick profile card */}
              <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-sm">
                    {currentUser?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface leading-tight">{currentUser?.name}</p>
                    <p className="text-xs text-on-surface-variant">{currentUser?.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm text-emerald-500">verified_user</span>
                  <span>Member since <span className="font-semibold text-on-surface">{currentUser?.joinedDate}</span></span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
