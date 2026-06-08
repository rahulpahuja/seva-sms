import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';

export default function NotificationPane({ open, onClose }) {
  const { notifications, currentUser, readNotifIds, markNotifRead, markAllNotifsRead, language } = useApp();
  const t = key => getTranslation(language, key);

  const mine = notifications.filter(
    n => n.targetUserId === 'all' || n.targetUserId === currentUser?.role
  ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const unreadCount = mine.filter(n => !readNotifIds.has(n.id)).length;

  const handleMarkAll = () => markAllNotifsRead(mine.map(n => n.id));

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="notif-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-[60]"
          />

          {/* Pane */}
          <motion.div
            key="notif-pane"
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.97 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed top-16 right-3 sm:right-5 w-[calc(100vw-24px)] sm:w-88 max-w-sm bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl shadow-2xl z-[70] overflow-hidden"
            style={{ maxHeight: 'calc(100dvh - 80px)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant bg-surface-container/50">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">notifications</span>
                <h3 className="font-bold text-on-surface text-sm">{t('notifications')}</h3>
                {unreadCount > 0 && (
                  <span className="bg-error text-on-error text-[10px] font-bold px-1.5 py-0.5 rounded-full">{unreadCount}</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAll}
                    className="text-[10px] font-semibold text-primary hover:text-primary/70 px-2 py-1 rounded-lg hover:bg-primary/8 transition-colors cursor-pointer"
                  >
                    {t('markAllRead')}
                  </button>
                )}
                <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-container cursor-pointer text-on-surface-variant transition-colors">
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(100dvh - 148px)' }}>
              {mine.length === 0 ? (
                <div className="py-12 flex flex-col items-center gap-3 text-on-surface-variant px-5">
                  <span className="material-symbols-outlined text-4xl opacity-30">notifications_none</span>
                  <p className="text-sm text-center">{t('noNotifications')}</p>
                </div>
              ) : (
                <div className="p-3 space-y-1.5">
                  {mine.map((n, i) => {
                    const isRead = readNotifIds.has(n.id);
                    return (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`group relative flex gap-3 p-3 rounded-xl transition-colors ${
                          isRead
                            ? 'hover:bg-surface-container/50'
                            : 'bg-primary/5 dark:bg-primary/10 hover:bg-primary/8 dark:hover:bg-primary/15'
                        }`}
                      >
                        {/* Unread dot */}
                        {!isRead && (
                          <span className="absolute top-3.5 right-3 w-2 h-2 rounded-full bg-primary shrink-0" />
                        )}

                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${isRead ? 'bg-surface-container' : 'bg-seva-saffron/15'}`}>
                          <span className={`material-symbols-outlined text-sm ${isRead ? 'text-on-surface-variant' : 'text-seva-saffron'}`}>campaign</span>
                        </div>

                        <div className="min-w-0 flex-1 pr-4">
                          <p className={`text-xs leading-snug ${isRead ? 'font-medium text-on-surface-variant' : 'font-bold text-on-surface'}`}>{n.title}</p>
                          <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5 line-clamp-2">{n.description}</p>
                          <div className="flex items-center justify-between mt-1.5">
                            <p className={`text-[10px] font-semibold ${isRead ? 'text-on-surface-variant/60' : 'text-primary'}`}>
                              {new Date(n.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              {' · '}
                              {new Date(n.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            {!isRead && (
                              <button
                                onClick={() => markNotifRead(n.id)}
                                className="text-[10px] font-semibold text-primary hover:text-primary/70 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shrink-0 ml-2"
                              >
                                {t('markRead')}
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer — only when there are read items */}
            {mine.length > 0 && unreadCount === 0 && (
              <div className="px-4 py-2.5 border-t border-outline-variant bg-surface-container/30 text-center">
                <p className="text-[10px] text-on-surface-variant font-medium flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-xs text-emerald-500">check_circle</span>
                  {t('allCaughtUp')}
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
