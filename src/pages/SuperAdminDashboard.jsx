import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, staggerChildren: 0.09 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

export default function SuperAdminDashboard() {
  const { usersList, donations, expenses, approveUser, rejectUser, language } = useApp();
  const t = key => getTranslation(language, key);

  const admins = usersList.filter(u => u.role === 'admin');
  const pendingAdmins = admins.filter(u => u.status === 'pending');
  const approvedAdmins = admins.filter(u => u.status === 'approved');
  const totalSevadars = usersList.filter(u => u.role === 'sevadar' && u.status === 'approved').length;

  const totalDonations = donations.filter(d => d.status === 'Approved').reduce((acc, d) => acc + d.amount, 0);
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netBalance = totalDonations - totalExpenses;

  const stats = [
    { label: t('activeAdmins'),    value: approvedAdmins.length,                         sub: `${pendingAdmins.length} ${t('pendingAdminApprovals').toLowerCase()}`, icon: 'admin_panel_settings', bg: 'bg-primary'     },
    { label: t('totalSevadars'),   value: totalSevadars,                                  sub: t('approvedSevadars'),                                                  icon: 'group',                bg: 'bg-tertiary'    },
    { label: t('totalCollections'),value: `₹${totalDonations.toLocaleString('en-IN')}`,   sub: t('approvedDonations'),                                                icon: 'payments',             bg: 'bg-emerald-600' },
    { label: 'Net Balance',        value: `₹${Math.abs(netBalance).toLocaleString('en-IN')}`, sub: `₹${totalExpenses.toLocaleString('en-IN')} ${t('totalExpenses').toLowerCase()}`, icon: 'account_balance_wallet', bg: netBalance >= 0 ? 'bg-secondary' : 'bg-error' },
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
                <span className="material-symbols-outlined text-primary text-lg">corporate_fare</span>
              </div>
              <h1 className="text-2xl font-bold font-headline-md text-on-background">
                {getTranslation(language, 'superAdminDashboard')}
              </h1>
            </div>
            <p className="text-sm text-on-surface-variant ml-12">
              Manage system access and review global financials.
            </p>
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
            {/* Admin Approval Queue */}
            <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
                <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">how_to_reg</span>
                  {language === 'en' ? 'Admin Registration Requests' : 'प्रशासक पंजीकरण अनुरोध'}
                </h2>
                {pendingAdmins.length > 0 && (
                  <span className="text-xs font-bold bg-error text-on-error px-2 py-0.5 rounded-full">
                    {pendingAdmins.length} pending
                  </span>
                )}
              </div>

              {pendingAdmins.length === 0 ? (
                <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-3xl text-emerald-500 opacity-70">check_circle</span>
                  <p className="text-sm">No pending admin requests.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide border-b border-outline-variant">
                        <th className="px-5 py-3 text-left">Name</th>
                        <th className="px-5 py-3 text-left">Email</th>
                        <th className="px-5 py-3 text-left">Center</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingAdmins.map((adm, i) => (
                        <motion.tr
                          key={adm.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="border-b border-outline-variant/60 hover:bg-surface-container/50 transition-colors"
                        >
                          <td className="px-5 py-3 font-bold text-on-surface">{adm.name}</td>
                          <td className="px-5 py-3 text-on-surface-variant text-xs">{adm.email}</td>
                          <td className="px-5 py-3 text-on-surface-variant text-xs">{adm.center || 'Global HQ'}</td>
                          <td className="px-5 py-3">
                            <div className="flex justify-end gap-2">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => approveUser(adm.id)}
                                className="px-3 py-1.5 bg-primary text-on-primary font-semibold rounded-lg text-xs cursor-pointer transition-colors hover:bg-primary-container hover:text-on-primary-container"
                              >
                                Approve
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => rejectUser(adm.id)}
                                className="px-3 py-1.5 border border-error text-error hover:bg-error-container hover:text-on-error-container font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                              >
                                Reject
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

            {/* Active Admins */}
            <motion.div variants={fadeUp} className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
                <h2 className="font-bold text-on-surface text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-lg">verified_user</span>
                  {language === 'en' ? 'Active Admins' : 'सक्रिय प्रशासक'}
                </h2>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-full">
                  {approvedAdmins.length} active
                </span>
              </div>

              <div className="p-4 space-y-2.5 max-h-[320px] overflow-y-auto">
                {approvedAdmins.length === 0 ? (
                  <p className="text-sm text-on-surface-variant py-4 text-center">No active admins.</p>
                ) : (
                  approvedAdmins.map((adm, i) => (
                    <motion.div
                      key={adm.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-center gap-3 p-3 bg-surface-container/60 dark:bg-surface-container-high rounded-xl border border-outline-variant/60"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-xs font-bold shrink-0">
                        {adm.name?.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-on-surface truncate">{adm.name}</p>
                        <p className="text-[10px] text-on-surface-variant truncate">{adm.email}</p>
                      </div>
                      <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                        {adm.center || 'HQ'}
                      </span>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
