import React, { useState, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import NotificationPane from './NotificationPane';

export default function Navbar() {
  const { currentUser, language, setLanguage, darkMode, setDarkMode, logout, sidebarOpen, setSidebarOpen, notifications, readNotifIds } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  const myNotifCount = notifications.filter(
    n => (n.targetUserId === 'all' || n.targetUserId === currentUser?.role) && !readNotifIds.has(n.id)
  ).length;

  const profileImg = currentUser?.profilePic
    || (currentUser?.role === 'admin'
      ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuATAOze10r5PMmCllWI0TCFbEhPw5oi18kgok8KuE2bBgIlyQEAxsj-iQHh--fp4F5nidK6MLW-XLsuO8xKvBodmDJSN8dCSXj3uKZHdb1lIf-D9sjvNe45cWjPK-iaySbl0SnQ361c_lf5EwCvV9CHCILrQB_5sI0HkeWKxVJjZ-qwIsc0WVBwVrS7fwpQhQ9AIBFNnRqwyHkI8eKMK90tIX5b_w3Hv8uAfX2AkD8zmFp8z6_Bg7CjhriBkF1HUc2DjP4-15_GW4LW'
      : 'https://lh3.googleusercontent.com/aida-public/AB6AXuATgDP3JjyyBReEkkMs1CZKHmR6jH4irI36GlKlgD6460aQKySz0WfWLM4z8akI-uHi5fb-UIRadczR94tLRBhl1CdacI6173Xc0x6ro11Y_MBGOcRZcEdOOF-HFBi3wZkQLPZCOVKcLtgoLNeC9TdhIGq2Z8rWbAznCBoVStMlIVL0GPJjnLnDD45HBdHb-pxqW5sEi4b059FbF_6_77zKQYdJJWscmNf5xRWtA8Q9Hz9Yexd_t4iw7_mPZRm0lNNCswFWgqyva0ZD');

  return (
    <>
      <header className="bg-surface-container-low border-b border-outline-variant shadow-sm sticky top-0 z-50 h-16 transition-colors duration-200">
        <div className="flex items-center justify-between h-full px-4 sm:px-6">

          {/* Left */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-surface-container transition-colors cursor-pointer text-on-surface"
              >
                <span className="material-symbols-outlined text-xl">{sidebarOpen ? 'close' : 'menu'}</span>
              </button>
            )}

            <Link to={currentUser ? `/${currentUser.role}` : '/'} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[26px]">volunteer_activism</span>
              <span className="text-lg font-bold text-primary hidden sm:block">{getTranslation(language, 'title')}</span>
              <span className="text-lg font-bold text-primary sm:hidden">Seva</span>
            </Link>

            {currentUser && (
              <nav className="hidden md:flex gap-1 items-center h-16 ml-4">
                <Link to={`/${currentUser.role}`}
                  className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${isActive(`/${currentUser.role}`) ? 'text-primary bg-primary/8' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'}`}
                >
                  {getTranslation(language, 'dashboard')}
                </Link>
                {(currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
                  <Link to="/expenses"
                    className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${isActive('/expenses') ? 'text-primary bg-primary/8' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'}`}
                  >
                    {getTranslation(language, 'financials')}
                  </Link>
                )}
                <Link to="/settings"
                  className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${isActive('/settings') ? 'text-primary bg-primary/8' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'}`}
                >
                  {getTranslation(language, 'settings')}
                </Link>
              </nav>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-1 sm:gap-2">
            {currentUser && (
              <div className="relative hidden lg:block mr-1">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">search</span>
                <input
                  className="pl-9 pr-4 py-2 bg-surface-container rounded-full text-sm focus:ring-2 focus:ring-primary w-44 xl:w-56 outline-none text-on-surface transition-all"
                  placeholder={getTranslation(language, 'searchPortal')}
                  type="text"
                />
              </div>
            )}

            <button
              onClick={() => setLanguage(prev => prev === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-outline-variant hover:bg-surface-container transition-all cursor-pointer text-on-surface text-xs font-semibold"
            >
              <span className="material-symbols-outlined text-base">translate</span>
              <span className="hidden sm:inline">{language === 'en' ? 'EN' : 'HI'}</span>
            </button>

            <button
              onClick={() => setDarkMode(prev => !prev)}
              className="p-2 rounded-full hover:bg-surface-container transition-colors cursor-pointer text-on-surface"
            >
              <span className="material-symbols-outlined text-xl">{darkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>

            {/* Notification bell */}
            {currentUser && (
              <button
                onClick={() => setNotifOpen(v => !v)}
                className="relative p-2 rounded-full hover:bg-surface-container transition-colors cursor-pointer text-on-surface"
              >
                <span className="material-symbols-outlined text-xl">notifications</span>
                {myNotifCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-error text-on-error text-[9px] font-bold rounded-full flex items-center justify-center">
                    {myNotifCount > 9 ? '9+' : myNotifCount}
                  </span>
                )}
              </button>
            )}

            {currentUser && (
              <button
                onClick={handleLogout}
                className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 text-error cursor-pointer transition-colors"
                title={getTranslation(language, 'logout')}
              >
                <span className="material-symbols-outlined text-xl">logout</span>
              </button>
            )}

            {currentUser && (
              <div className="flex items-center gap-2 ml-1 pl-2 border-l border-outline-variant">
                <img alt="Profile" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20 cursor-pointer" src={profileImg}
                  onClick={() => navigate('/settings')}
                />
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-bold text-on-surface truncate max-w-[100px]">{currentUser.name}</p>
                  <p className="text-[10px] text-on-surface-variant capitalize">{currentUser.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification pane */}
      <NotificationPane open={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
