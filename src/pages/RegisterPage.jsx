import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

export default function RegisterPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('sevadar');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const res = await registerUser({ name, email, phone, password, role });
    setLoading(false);
    if (res.success) {
      setSuccess(true);
    } else {
      setError(res.message);
    }
  };

  const isAdmin = role === 'admin';

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        {/* Back link */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-primary font-semibold mb-6 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Sign In
        </button>

        <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-primary text-lg">person_add</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-on-surface">Create an Account</h1>
                <p className="text-xs text-on-surface-variant">Join SevaPortal — your request will be reviewed by an admin.</p>
              </div>
            </div>

            {/* Role toggle */}
            <div className="flex gap-2 p-1 bg-surface-container rounded-xl mb-2">
              {[
                { id: 'sevadar', icon: 'volunteer_activism', label: 'Sevadar' },
                { id: 'admin',   icon: 'admin_panel_settings', label: 'Admin'   },
              ].map(r => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => { setRole(r.id); setError(''); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                    role === r.id
                      ? 'bg-surface-container-lowest dark:bg-surface shadow-sm text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">{r.icon}</span>
                  {r.label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-on-surface-variant text-center">
              {isAdmin
                ? 'Admin accounts require super-admin approval before activation.'
                : 'Sevadar accounts require admin approval before you can log in.'}
            </p>
          </div>

          <div className="px-8 pb-8">
            <AnimatePresence>
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-8 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl text-emerald-600 dark:text-emerald-400">check_circle</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-base mb-1">Registration Submitted!</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Your {isAdmin ? 'admin' : 'sevadar'} account request has been received. An admin will review and approve it shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/')}
                    className="mt-2 px-6 py-2.5 bg-primary text-on-primary font-semibold rounded-xl text-sm cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" variants={fadeUp} initial="initial" animate="animate" onSubmit={handleSubmit} className="space-y-4">
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="flex items-center gap-2 px-4 py-3 bg-error-container text-on-error-container rounded-xl text-xs font-semibold"
                      >
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Gurpreet Singh"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary outline-none text-sm text-on-surface"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@sevaportal.org"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary outline-none text-sm text-on-surface"
                    />
                  </div>

                  {/* Phone (optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                      Phone <span className="normal-case font-normal">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary outline-none text-sm text-on-surface"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">Password</label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        required
                        className="w-full px-4 py-3 pr-11 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary outline-none text-sm text-on-surface"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">{showPass ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">Confirm Password</label>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface dark:bg-surface-container-high focus:ring-2 focus:ring-primary outline-none text-sm text-on-surface"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 bg-primary text-on-primary font-bold rounded-xl shadow-md text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-on-primary/40 border-t-on-primary rounded-full animate-spin" />
                    ) : (
                      <span className="material-symbols-outlined text-base">how_to_reg</span>
                    )}
                    {loading ? 'Submitting…' : `Register as ${isAdmin ? 'Admin' : 'Sevadar'}`}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
