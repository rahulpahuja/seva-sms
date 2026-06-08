import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

async function compressAndEncode(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 256;
        const scale = Math.min(MAX / img.width, MAX / img.height, 1);
        canvas.width  = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

const HEADING_FONTS = [
  { id: 'source-serif-4', label: 'Source Serif 4', style: "'Source Serif 4', serif" },
  { id: 'playfair',       label: 'Playfair Display', style: "'Playfair Display', serif" },
  { id: 'poppins',        label: 'Poppins',          style: "'Poppins', sans-serif" },
  { id: 'inter',          label: 'Inter',            style: "'Inter', sans-serif" },
];

const BODY_FONTS = [
  { id: 'work-sans', label: 'Work Sans',  style: "'Work Sans', sans-serif" },
  { id: 'inter',     label: 'Inter',      style: "'Inter', sans-serif" },
  { id: 'nunito',    label: 'Nunito',     style: "'Nunito', sans-serif" },
  { id: 'roboto',    label: 'Roboto',     style: "'Roboto', sans-serif" },
];

const SCALES = [
  { id: 'small',  label: 'Small'  },
  { id: 'medium', label: 'Medium' },
  { id: 'large',  label: 'Large'  },
];

const THEMES = [
  { id: 'default', label: 'Default Portal',   sub: 'Balanced corporate aesthetic',    icon: 'palette',              color: 'bg-primary' },
  { id: 'sevak',   label: 'Sevadar Warmth',   sub: 'Tactile, grounded saffron tones', icon: 'volunteer_activism',   color: 'bg-seva-saffron' },
  { id: 'admin',   label: 'Admin High-Focus', sub: 'Precision teal and slate',         icon: 'admin_panel_settings', color: 'bg-secondary' },
];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.36, ease: 'easeOut' } },
};

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full relative transition-colors duration-200 cursor-pointer shrink-0 ${value ? 'bg-primary' : 'bg-outline-variant'}`}
    >
      <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${value ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
}

function Card({ children, className = '' }) {
  return (
    <motion.div
      variants={fadeUp}
      className={`bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}

function CardHeader({ icon, iconColor = 'text-primary', title, sub }) {
  return (
    <div className="flex items-center gap-3 px-5 py-3.5 border-b border-outline-variant bg-surface-container/40">
      <span className={`material-symbols-outlined ${iconColor} text-lg`}>{icon}</span>
      <div>
        <h3 className="font-bold text-on-surface text-sm">{title}</h3>
        {sub && <p className="text-[10px] text-on-surface-variant">{sub}</p>}
      </div>
    </div>
  );
}

export default function AppSettings() {
  const { currentUser, language, setLanguage, theme, setTheme, darkMode, setDarkMode, fontSettings, setFontSettings, updateProfilePicture } = useApp();
  const picInputRef = useRef(null);
  const [picUploading, setPicUploading] = useState(false);

  const [timezone, setTimezone] = useState('(GMT+05:30) India Standard Time');

  const [localFont, setLocalFont] = useState({ ...fontSettings });
  const localFontRef = useRef(localFont);

  const [toastMessage, setToastMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const showToast = (msg) => { setToastMessage(msg); setTimeout(() => setToastMessage(''), 3000); };

  const updateFont = (key, value) => {
    const updated = { ...localFontRef.current, [key]: value };
    localFontRef.current = updated;
    setLocalFont(updated);
    const root = document.documentElement;
    const headingMap = { 'source-serif-4': "'Source Serif 4', serif", playfair: "'Playfair Display', serif", inter: "'Inter', sans-serif", poppins: "'Poppins', sans-serif" };
    const bodyMap   = { 'work-sans': "'Work Sans', sans-serif", inter: "'Inter', sans-serif", nunito: "'Nunito', sans-serif", roboto: "'Roboto', sans-serif" };
    const scaleMap  = { small: '14px', medium: '16px', large: '18px' };
    if (key === 'headingFamily') { root.style.setProperty('--font-headline-md', headingMap[value]); root.style.setProperty('--font-headline-sm', headingMap[value]); }
    else if (key === 'bodyFamily') { root.style.setProperty('--font-body-md', bodyMap[value]); root.style.setProperty('--font-label-md', bodyMap[value]); root.style.setProperty('--font-label-sm', bodyMap[value]); }
    else if (key === 'scale') { root.style.fontSize = scaleMap[value]; }
  };

  useEffect(() => { return () => { setFontSettings(localFontRef.current); }; }, []);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => { setIsSaving(false); showToast('Configuration saved successfully'); }, 800);
  };

  const applyTheme = (id) => { setTheme(id); showToast(`Applied "${THEMES.find(t => t.id === id)?.label}" theme`); };

  const handlePicChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPicUploading(true);
    const b64 = await compressAndEncode(file);
    await updateProfilePicture(b64);
    setPicUploading(false);
    showToast('Profile picture updated');
  };

  const profileImg = currentUser?.profilePic || (currentUser?.role === 'admin'
    ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuATAOze10r5PMmCllWI0TCFbEhPw5oi18kgok8KuE2bBgIlyQEAxsj-iQHh--fp4F5nidK6MLW-XLsuO8xKvBodmDJSN8dCSXj3uKZHdb1lIf-D9sjvNe45cWjPK-iaySbl0SnQ361c_lf5EwCvV9CHCILrQB_5sI0HkeWKxVJjZ-qwIsc0WVBwVrS7fwpQhQ9AIBFNnRqwyHkI8eKMK90tIX5b_w3Hv8uAfX2AkD8zmFp8z6_Bg7CjhriBkF1HUc2DjP4-15_GW4LW'
    : 'https://lh3.googleusercontent.com/aida-public/AB6AXuATgDP3JjyyBReEkkMs1CZKHmR6jH4irI36GlKlgD6460aQKySz0WfWLM4z8akI-uHi5fb-UIRadczR94tLRBhl1CdacI6173Xc0x6ro11Y_MBGOcRZcEdOOF-HFBi3wZkQLPZCOVKcLtgoLNeC9TdhIGq2Z8rWbAznCBoVStMlIVL0GPJjnLnDD45HBdHb-pxqW5sEi4b059FbF_6_77zKQYdJJWscmNf5xRWtA8Q9Hz9Yexd_t4iw7_mPZRm0lNNCswFWgqyva0ZD');

  const roleLabel = { superadmin: 'Super Administrator', admin: 'Institution Administrator', sevadar: 'Dedicated Sevadar' };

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
          {/* Header row */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-3 mb-0.5">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-base">settings</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold font-headline-md text-on-background">
                  {getTranslation(language, 'systemSettings')}
                </h1>
              </div>
              <p className="text-xs text-on-surface-variant ml-11">Profile, appearance, typography and security.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm disabled:opacity-70 shrink-0 self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-sm">{isSaving ? 'autorenew' : 'save'}</span>
              {isSaving ? 'Saving…' : getTranslation(language, 'saveConfig')}
            </motion.button>
          </motion.div>

          {/* Toast */}
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-5 right-5 bg-surface-container-highest text-on-surface px-4 py-3 rounded-xl shadow-xl border border-outline-variant flex items-center gap-2 z-[100]"
            >
              <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
              <span className="text-sm font-semibold">{toastMessage}</span>
            </motion.div>
          )}

          {/* ── Profile card (full-width) ── */}
          {currentUser && (
            <Card className="mb-5">
              {/* Gradient banner — avatar floats out of it via absolute */}
              <div className="h-20 sm:h-24 bg-gradient-to-r from-primary via-primary/80 to-secondary/60 relative overflow-visible">
                <div className="absolute inset-0 opacity-10 overflow-hidden rounded-t-2xl" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                {/* Avatar anchored to bottom-left of banner, half below */}
                <div
                  className="absolute left-5 -bottom-8 group cursor-pointer"
                  onClick={() => picInputRef.current?.click()}
                >
                  <img
                    alt="Profile"
                    className="w-16 h-16 rounded-2xl object-cover border-4 border-surface-container-lowest dark:border-surface-container shadow-lg transition-opacity group-hover:opacity-75"
                    src={profileImg}
                  />
                  <div className="absolute inset-0 rounded-xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-base">{picUploading ? 'autorenew' : 'photo_camera'}</span>
                  </div>
                  <input ref={picInputRef} type="file" accept="image/*" className="hidden" onChange={handlePicChange} />
                </div>
              </div>

              {/* Text content — always below gradient, never overlapping */}
              <div className="px-5 pb-4 pt-10 flex flex-col sm:flex-row sm:items-center gap-3 bg-surface-container-lowest dark:bg-surface-container rounded-b-2xl">
                <div className="flex-1">
                  <h2 className="text-base font-bold text-on-surface">{currentUser.name}</h2>
                  <p className="text-sm font-semibold text-on-surface-variant flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-sm text-primary">verified_user</span>
                    {roleLabel[currentUser.role]}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{currentUser.email}</p>
                </div>
                <div className="flex gap-5 shrink-0">
                  {currentUser.role === 'sevadar' && (
                    <div className="text-center">
                      <p className="text-base font-bold text-on-surface">{currentUser.sevaHours || 0}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">Seva Hrs</p>
                    </div>
                  )}
                  <div className="text-center">
                    <p className="text-base font-bold text-on-surface">{currentUser.joinedDate?.split('-')[0] || '—'}</p>
                    <p className="text-[10px] text-on-surface-variant font-medium">Joined</p>
                  </div>
                  <div className="text-center">
                    <span className="inline-block bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                      {currentUser.role === 'superadmin' ? 'Super' : currentUser.role}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* ── Row 2: Language | Display ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

            {/* Language & Region */}
            <Card>
              <CardHeader icon="translate" iconColor="text-tertiary" title={getTranslation(language, 'localization')} />
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-xs text-on-surface-variant mb-2">{getTranslation(language, 'preferredLanguage')}</p>
                  <div className="flex p-1 bg-surface-container rounded-xl">
                    {[{ id: 'en', label: 'English' }, { id: 'hi', label: 'हिन्दी' }].map(l => (
                      <button key={l.id} onClick={() => setLanguage(l.id)}
                        className={`flex-1 py-2 rounded-lg font-bold transition-all text-sm cursor-pointer ${language === l.id ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                      >{l.label}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">{getTranslation(language, 'timezone')}</label>
                  <select value={timezone} onChange={e => setTimezone(e.target.value)}
                    className="w-full px-3 py-2.5 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option>(GMT+05:30) India Standard Time</option>
                    <option>(GMT+00:00) UTC</option>
                    <option>(GMT-05:00) Eastern Time</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Display */}
            <Card>
              <CardHeader icon="dark_mode" iconColor="text-secondary" title="Display" />
              <div className="p-4 space-y-4">
                {[
                  { label: 'Dark Mode',         sub: 'Switch to dark interface',  value: darkMode, onChange: setDarkMode },
                  { label: 'Compact Density',   sub: 'Tighter card spacing',      value: false,    onChange: () => {} },
                  { label: 'Reduce Animations', sub: 'Disable motion effects',    value: false,    onChange: () => {} },
                ].map(r => (
                  <div key={r.label} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-on-surface truncate">{r.label}</p>
                      <p className="text-xs text-on-surface-variant">{r.sub}</p>
                    </div>
                    <Toggle value={r.value} onChange={r.onChange} />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* ── Row 3: Themes (2/3) + Typography (1/3) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            {/* Themes — spans 2 */}
            <Card className="lg:col-span-2">
              <CardHeader icon="palette" title={getTranslation(language, 'appearance')} />
              <div className="p-4">
                <p className="text-xs text-on-surface-variant mb-4">{getTranslation(language, 'themeDesc')}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {THEMES.map(t => (
                    <button key={t.id} onClick={() => applyTheme(t.id)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${theme === t.id ? 'border-primary bg-surface-container' : 'border-transparent bg-surface-container hover:border-outline'}`}
                    >
                      <div className={`w-10 h-10 ${t.color} rounded-xl flex items-center justify-center text-white mb-3`}>
                        <span className="material-symbols-outlined text-lg">{t.icon}</span>
                      </div>
                      <p className="font-bold text-xs text-on-surface mb-0.5">{t.label}</p>
                      <p className="text-[10px] text-on-surface-variant">{t.sub}</p>
                      {theme === t.id && (
                        <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          <span className="material-symbols-outlined text-xs">check_circle</span> Active
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Typography */}
            <Card>
              <CardHeader icon="text_fields" title="Typography" sub="Auto-saved on navigate" />
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wide">Heading Font</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {HEADING_FONTS.map(f => (
                      <button key={f.id} onClick={() => updateFont('headingFamily', f.id)} style={{ fontFamily: f.style }}
                        className={`py-2 px-2 rounded-lg text-xs border transition-all cursor-pointer text-left truncate ${localFont.headingFamily === f.id ? 'border-primary bg-primary-container text-on-primary-container font-semibold' : 'border-outline-variant bg-surface-container text-on-surface-variant'}`}
                      >{f.label}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wide">Body Font</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {BODY_FONTS.map(f => (
                      <button key={f.id} onClick={() => updateFont('bodyFamily', f.id)} style={{ fontFamily: f.style }}
                        className={`py-2 px-2 rounded-lg text-xs border transition-all cursor-pointer text-left truncate ${localFont.bodyFamily === f.id ? 'border-primary bg-primary-container text-on-primary-container font-semibold' : 'border-outline-variant bg-surface-container text-on-surface-variant'}`}
                      >{f.label}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wide">Scale</p>
                  <div className="flex gap-1.5">
                    {SCALES.map(s => (
                      <button key={s.id} onClick={() => updateFont('scale', s.id)}
                        className={`flex-1 py-2 rounded-lg text-xs border font-semibold transition-all cursor-pointer ${localFont.scale === s.id ? 'border-primary bg-primary-container text-on-primary-container' : 'border-outline-variant bg-surface-container text-on-surface-variant'}`}
                      >{s.label}</button>
                    ))}
                  </div>
                </div>
                <div className="p-3 bg-surface-container rounded-xl border border-outline-variant">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold mb-1.5">Preview</p>
                  <p className="font-bold text-on-surface text-sm leading-tight mb-1" style={{ fontFamily: HEADING_FONTS.find(f => f.id === localFont.headingFamily)?.style }}>
                    Seva Management Portal
                  </p>
                  <p className="text-xs text-on-surface-variant" style={{ fontFamily: BODY_FONTS.find(f => f.id === localFont.bodyFamily)?.style }}>
                    Selfless service to the community.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
