import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function LandingLogin() {
  const { login, language } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setErrorMsg('');

    await new Promise(r => setTimeout(r, 320));
    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      navigate(`/${res.user.role}`);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero */}
      <section className="relative flex-1 flex items-center overflow-hidden min-h-[100dvh]">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-10 dark:opacity-5 filter grayscale"
            alt="Temple courtyard"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqry_w0iSavTxnlPRZ-8qrEC1nB_TH57a_ti5Sno-RJ3DqSJ8ETo-nz3M4nL-BmyX0UPGd0vRoAkSJTbygADSAKeuioNdLrExR56Vg3rCjTX-yQZ2sjYVQtgp8-K2DLJV_VP5fmrp913bP3DxEJsOOtaK7VF7ahZpNYj_vAq3iXBjExvsEghrxkwc3dj387rGzgwwy_rTQOzmcBE33KPqzWsS6KZzaDf78AU8ZAK1nRKMDXfp7Xry2xzSlZIMjvNHMOnThG53CjFXp"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-primary/5"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center py-16">

          {/* Left — Branding */}
          <motion.div
            className="max-w-xl"
            initial="initial"
            animate="animate"
            transition={{ staggerChildren: 0.12 }}
          >
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container text-xs font-semibold px-4 py-1.5 rounded-full mb-6"
            >
              <span className="material-symbols-outlined text-sm">volunteer_activism</span>
              Management System for Dharmic Institutions
            </motion.span>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-4xl lg:text-5xl font-bold font-headline-md leading-tight text-on-background mb-5"
            >
              Bridging Administration with{' '}
              <span className="text-primary italic">Selfless Service</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-base text-on-surface-variant mb-10 leading-relaxed"
            >
              SevaPortal is a comprehensive digital hub for the modern Dharmic institution — manage volunteer logistics, track financial contributions, and coordinate community events.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => navigate('/register')}
                className="bg-seva-saffron hover:bg-orange-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span className="material-symbols-outlined text-sm">person_add</span>
                Create an Account
              </button>
            </motion.div>

            {/* Feature pills */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-3 mt-10"
            >
              {[
                { icon: 'analytics', label: 'Real-time Insights' },
                { icon: 'payments', label: 'Financial Transparency' },
                { icon: 'diversity_3', label: 'Collaborative Tools' },
              ].map(f => (
                <span key={f.label} className="inline-flex items-center gap-1.5 text-xs text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-full px-3 py-1.5">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 14 }}>{f.icon}</span>
                  {f.label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Login Card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
            className="w-full max-w-md mx-auto"
          >
            <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl shadow-2xl p-8">
              {/* Card header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary text-lg">lock</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-on-surface font-headline-sm">
                    {getTranslation(language, 'accessPortal')}
                  </h2>
                  <p className="text-xs text-on-surface-variant">Sign in to your account</p>
                </div>
              </div>

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-error-container text-on-error-container p-3.5 rounded-xl text-xs font-semibold mb-5 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">error</span>
                  {errorMsg}
                </motion.div>
              )}

              <form className="space-y-4" onSubmit={handleLoginSubmit}>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    autoComplete="email"
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-on-surface text-sm"
                    placeholder="you@sevaportal.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      className="w-full px-4 py-3 pr-11 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-on-surface text-sm"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer">
                    <input className="rounded border-outline-variant cursor-pointer accent-primary" type="checkbox" />
                    Remember me
                  </label>
                  <a className="text-xs text-primary font-semibold hover:underline" href="#forgot">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-bold shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined text-sm animate-spin" style={{ animationDuration: '0.8s' }}>autorenew</span>
                      Signing in…
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">login</span>
                      {getTranslation(language, 'signIn')}
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-outline-variant text-center">
                <p className="text-xs text-on-surface-variant mb-3">New to SevaPortal?</p>
                <button
                  onClick={() => navigate('/register')}
                  className="w-full text-xs font-semibold text-primary border border-primary/30 hover:bg-primary/5 rounded-xl py-2.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">person_add</span>
                  Create an Account
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
