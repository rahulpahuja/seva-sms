import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';

export default function Sidebar({ onLogSevaClick }) {
  const { currentUser, language, sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();

  if (!currentUser) return null;

  const isActive = (path) => location.pathname === path;

  const closeOnMobile = () => setSidebarOpen(false);

  const NavLink = ({ to, icon, label, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 + 0.08, duration: 0.26 }}
    >
      <Link
        to={to}
        onClick={closeOnMobile}
        className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl transition-all ${
          isActive(to)
            ? 'bg-primary text-on-primary font-semibold shadow-sm'
            : 'text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-lg shrink-0">{icon}</span>
        <span className="text-sm">{label}</span>
        {isActive(to) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-on-primary/60 block shrink-0" />}
      </Link>
    </motion.div>
  );

  const t = key => getTranslation(language, key);

  const roleLinks = {
    superadmin: [
      { to: '/superadmin', icon: 'dashboard',  label: t('dashboard') },
      { to: '/expenses',   icon: 'bar_chart',  label: t('expenseReports') },
      { to: '/settings',   icon: 'settings',   label: t('settings') },
    ],
    admin: [
      { to: '/admin',     icon: 'dashboard',   label: t('dashboard') },
      { to: '/expenses',  icon: 'payments',    label: t('financials') },
      { to: '/feedback',  icon: 'rate_review', label: t('feedbackIdeas') },
      { to: '/settings',  icon: 'settings',    label: t('settings') },
    ],
    sevadar: [
      { to: '/sevadar',   icon: 'dashboard',   label: t('dashboard') },
      { to: '/feedback',  icon: 'rate_review', label: t('feedbackIdeas') },
      { to: '/settings',  icon: 'settings',    label: t('settings') },
    ],
  };

  const links = roleLinks[currentUser.role] || [];

  const SidebarContent = () => (
    <div className="flex flex-col h-full py-5">
      {/* Brand */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="px-5 mb-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-on-primary shrink-0">
            <span className="material-symbols-outlined text-lg">volunteer_activism</span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-on-surface leading-tight">{t('title')}</h2>
            <p className="text-[10px] text-on-surface-variant">{t('subtitle')}</p>
          </div>
        </div>
      </motion.div>

      {/* Role chip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.08 }}
        className="px-5 mb-4"
      >
        <div className="flex items-center gap-2 bg-surface-container rounded-xl px-3 py-2 border border-outline-variant/50">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-[10px] shrink-0">
            {currentUser.name?.charAt(0).toUpperCase()}
          </div>
          <span className="font-semibold text-on-surface text-xs truncate">{currentUser.name?.split(' ')[0]}</span>
          <span className="ml-auto bg-primary-container text-on-primary-container px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase shrink-0">
            {currentUser.role === 'superadmin' ? 'Super' : currentUser.role}
          </span>
        </div>
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 px-1">
        {links.map((link, i) => (
          <NavLink key={link.to} to={link.to} icon={link.icon} label={link.label} index={i} />
        ))}
      </nav>

      {/* Log Seva CTA */}
      {currentUser.role === 'sevadar' && onLogSevaClick && (
        <div className="px-4 mt-4 pt-4 border-t border-outline-variant mx-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { onLogSevaClick(); closeOnMobile(); }}
            className="w-full py-2.5 bg-seva-saffron text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            {t('logNewSeva') || 'Log New Seva'}
          </motion.button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop — always visible fixed sidebar */}
      <aside className="hidden md:flex flex-col h-[calc(100vh-64px)] w-64 bg-surface-container-low dark:bg-surface-container-lowest border-r border-outline-variant fixed left-0 top-16 z-40 transition-colors duration-200">
        <SidebarContent />
      </aside>

      {/* Mobile — slide-out drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeOnMobile}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 h-full w-72 bg-surface-container-low dark:bg-surface-container-lowest z-50 md:hidden shadow-2xl overflow-y-auto"
            >
              {/* Close button */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-outline-variant">
                <span className="text-sm font-bold text-on-surface">{t('dashboard')}</span>
                <button onClick={closeOnMobile} className="p-1.5 rounded-lg hover:bg-surface-container cursor-pointer text-on-surface-variant">
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
