import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, set, update, get } from 'firebase/database';

const DEFAULT_PASSWORD = 'seva@1234';

async function seedAdditionalData() {
  const flagSnap = await get(ref(db, 'meta/seeded_v2'));
  if (flagSnap.exists()) return;

  const extraUsers = {
    admin_balvir: { id: 'admin_balvir', name: 'Balvir Singh', email: 'balvir@sevaportal.org', role: 'admin', status: 'approved', joinedDate: '2021-08-10', sevaHours: 310, password: DEFAULT_PASSWORD },
    admin_simran: { id: 'admin_simran', name: 'Simran Kaur', email: 'simran@sevaportal.org', role: 'admin', status: 'approved', joinedDate: '2023-03-22', sevaHours: 190, password: DEFAULT_PASSWORD },
    sevadar_jaspreet: { id: 'sevadar_jaspreet', name: 'Jaspreet Singh', email: 'jaspreet@sevaportal.org', role: 'sevadar', status: 'approved', joinedDate: '2024-01-05', sevaHours: 85, visits: 17, donationsCount: 3, password: DEFAULT_PASSWORD },
    sevadar_navneet: { id: 'sevadar_navneet', name: 'Navneet Kaur', email: 'navneet@sevaportal.org', role: 'sevadar', status: 'approved', joinedDate: '2024-02-14', sevaHours: 60, visits: 12, donationsCount: 1, password: DEFAULT_PASSWORD },
    sevadar_ranjit: { id: 'sevadar_ranjit', name: 'Ranjit Singh', email: 'ranjit@sevaportal.org', role: 'sevadar', status: 'pending', joinedDate: '2026-05-28', password: DEFAULT_PASSWORD },
    sevadar_kulwinder: { id: 'sevadar_kulwinder', name: 'Kulwinder Kaur', email: 'kulwinder@sevaportal.org', role: 'sevadar', status: 'approved', joinedDate: '2023-11-01', sevaHours: 200, visits: 40, donationsCount: 5, password: DEFAULT_PASSWORD },
  };

  const extraDonations = {
    TXN10004: { id: 'TXN10004', amount: 7500, sevaType: 'Education', date: '2026-05-10', status: 'Approved', sevadarId: 'sevadar_jaspreet', sevadarName: 'Jaspreet Singh' },
    TXN10005: { id: 'TXN10005', amount: 3000, sevaType: 'Food', date: '2026-05-15', status: 'Approved', sevadarId: 'sevadar_kulwinder', sevadarName: 'Kulwinder Kaur' },
    TXN10006: { id: 'TXN10006', amount: 10000, sevaType: 'Building', date: '2026-05-20', status: 'Approved', sevadarId: 'sevadar_kulwinder', sevadarName: 'Kulwinder Kaur' },
    TXN10007: { id: 'TXN10007', amount: 1500, sevaType: 'Clothing', date: '2026-05-25', status: 'Pending', sevadarId: 'sevadar_navneet', sevadarName: 'Navneet Kaur' },
    TXN10008: { id: 'TXN10008', amount: 4200, sevaType: 'Medical', date: '2026-06-01', status: 'Approved', sevadarId: 'sevadar_jaspreet', sevadarName: 'Jaspreet Singh' },
    TXN10009: { id: 'TXN10009', amount: 800, sevaType: 'Water', date: '2026-06-04', status: 'Pending', sevadarId: 'sevadar_navneet', sevadarName: 'Navneet Kaur' },
    TXN10010: { id: 'TXN10010', amount: 15000, sevaType: 'Building', date: '2026-06-06', status: 'Approved', sevadarId: 'sevadar_kulwinder', sevadarName: 'Kulwinder Kaur' },
    TXN10011: { id: 'TXN10011', amount: 2200, sevaType: 'Food', date: '2026-06-07', status: 'Pending', sevadarId: 'sevadar_jaspreet', sevadarName: 'Jaspreet Singh' },
  };

  const extraExpenses = {
    EXP104: { id: 'EXP104', amount: 8000, category: 'Electricity', description: 'Monthly electricity bill', currency: 'INR', date: '2026-05-31' },
    EXP105: { id: 'EXP105', amount: 3200, category: 'Kitchen', description: 'Dairy & ghee supplies', currency: 'INR', date: '2026-06-01' },
    EXP106: { id: 'EXP106', amount: 5500, category: 'Maintenance', description: 'Painting — main hall', currency: 'INR', date: '2026-06-03' },
    EXP107: { id: 'EXP107', amount: 1200, category: 'Transport', description: 'Fuel for seva vehicle', currency: 'INR', date: '2026-06-05' },
    EXP108: { id: 'EXP108', amount: 9500, category: 'Kitchen', description: 'Atta & dal bulk purchase', currency: 'INR', date: '2026-06-06' },
    EXP109: { id: 'EXP109', amount: 2800, category: 'Medical', description: 'First-aid kit restocking', currency: 'INR', date: '2026-06-07' },
  };

  const extraNotifs = {
    NOT103: { id: 'NOT103', title: 'Baisakhi Celebrations', description: 'All sevadars are invited to join the Baisakhi langar and celebrations this Saturday.', image: '', targetUserId: 'all', timestamp: '2026-06-05T08:00:00Z' },
    NOT104: { id: 'NOT104', title: 'New Sevadar Registrations', description: '3 new sevadars are awaiting approval. Please review from the Admin Dashboard.', image: '', targetUserId: 'admin', timestamp: '2026-06-06T11:30:00Z' },
    NOT105: { id: 'NOT105', title: 'Donation Drive — June', description: 'June building fund drive is open. Goal: ₹1,00,000. Current progress: 72%.', image: '', targetUserId: 'all', timestamp: '2026-06-07T07:00:00Z' },
  };

  await Promise.all([
    ...Object.entries(extraUsers).map(([id, u]) => set(ref(db, `users/${id}`), u)),
    ...Object.entries(extraDonations).map(([id, d]) => set(ref(db, `donations/${id}`), d)),
    ...Object.entries(extraExpenses).map(([id, e]) => set(ref(db, `expenses/${id}`), e)),
    ...Object.entries(extraNotifs).map(([id, n]) => set(ref(db, `notifications/${id}`), n)),
  ]);

  await set(ref(db, 'meta/seeded_v2'), true);
}

async function migratePasswords() {
  const flagSnap = await get(ref(db, 'meta/seeded_v3'));
  if (flagSnap.exists()) return;

  const usersSnap = await get(ref(db, 'users'));
  if (!usersSnap.exists()) return;

  const users = usersSnap.val();
  const patches = Object.values(users)
    .filter(u => !u.password)
    .map(u => update(ref(db, `users/${u.id}`), { password: DEFAULT_PASSWORD }));

  await Promise.all(patches);
  await set(ref(db, 'meta/seeded_v3'), true);
}

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Device-local state (not synced)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('seva_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [language, setLanguage] = useState(() => localStorage.getItem('seva_language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('seva_theme') || 'default');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('seva_dark_mode') === 'true');
  const [fontSettings, setFontSettings] = useState(() => {
    const saved = localStorage.getItem('seva_font_settings');
    return saved ? JSON.parse(saved) : {
      headingFamily: 'source-serif-4',
      bodyFamily: 'work-sans',
      scale: 'medium',
    };
  });

  // Sidebar open/close for mobile
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Read notification IDs — persisted in localStorage per user
  const [readNotifIds, setReadNotifIds] = useState(() => {
    try {
      const stored = localStorage.getItem('seva_read_notifs');
      return new Set(JSON.parse(stored) || []);
    } catch { return new Set(); }
  });

  const markNotifRead = (id) => {
    setReadNotifIds(prev => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('seva_read_notifs', JSON.stringify([...next]));
      return next;
    });
  };

  const markAllNotifsRead = (ids) => {
    setReadNotifIds(prev => {
      const next = new Set([...prev, ...ids]);
      localStorage.setItem('seva_read_notifs', JSON.stringify([...next]));
      return next;
    });
  };

  // Firebase-synced state
  const [usersList, setUsersList] = useState([]);
  const [donations, setDonations] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [sevaLogs, setSevaLogs] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  // currentUser ref so onValue callbacks always see the latest value without needing it as a dep
  const currentUserRef = React.useRef(currentUser);
  useEffect(() => { currentUserRef.current = currentUser; }, [currentUser]);

  // Subscribe to all Firebase collections, seeding defaults if empty
  useEffect(() => {
    seedAdditionalData();
    migratePasswords();

    let resolved = 0;
    const markDone = () => { if (++resolved === 6) setLoading(false); };

    const unsubUsers = onValue(ref(db, 'users'), (snap) => {
      if (!snap.exists()) {
        const defaults = {
          admin_harman: { id: 'admin_harman', name: 'Harmanpreet Singh', email: 'harman@sevaportal.org', role: 'admin', status: 'approved', joinedDate: '2022-01-15', sevaHours: 450, password: DEFAULT_PASSWORD },
          admin_preet: { id: 'admin_preet', name: 'Preet Kaur', email: 'preet@sevaportal.org', role: 'admin', status: 'pending', joinedDate: '2026-06-01', password: DEFAULT_PASSWORD },
          sevadar_gurdeep: { id: 'sevadar_gurdeep', name: 'Gurdeep Singh', email: 'gurdeep@sevaportal.org', role: 'sevadar', status: 'approved', joinedDate: '2023-04-10', sevaHours: 120, visits: 24, donationsCount: 2, password: DEFAULT_PASSWORD },
          sevadar_manpreet: { id: 'sevadar_manpreet', name: 'Manpreet Kaur', email: 'manpreet@sevaportal.org', role: 'sevadar', status: 'pending', joinedDate: '2026-06-05', password: DEFAULT_PASSWORD },
        };
        set(ref(db, 'users'), defaults);
        return;
      }
      const list = Object.values(snap.val());
      setUsersList(list);

      // Keep currentUser in sync — if their status was changed by an admin, reflect it immediately
      const cu = currentUserRef.current;
      if (cu && cu.role !== 'superadmin') {
        const fresh = list.find(u => u.id === cu.id);
        if (fresh) {
          if (fresh.status === 'rejected' && cu.status !== 'rejected') {
            // User was suspended while logged in — force logout
            setCurrentUser(null);
            localStorage.removeItem('seva_current_user');
          } else {
            // Merge any field updates (e.g. sevaHours, profilePic)
            const merged = { ...cu, ...fresh };
            if (JSON.stringify(merged) !== JSON.stringify(cu)) {
              setCurrentUser(merged);
              localStorage.setItem('seva_current_user', JSON.stringify(merged));
            }
          }
        }
      }

      markDone();
    });

    const unsubDonations = onValue(ref(db, 'donations'), (snap) => {
      if (!snap.exists()) {
        const defaults = {
          TXN10001: { id: 'TXN10001', amount: 5000, sevaType: 'Building', date: '2026-06-01', status: 'Approved', sevadarId: 'sevadar_gurdeep', sevadarName: 'Gurdeep Singh' },
          TXN10002: { id: 'TXN10002', amount: 1100, sevaType: 'Food', date: '2026-06-03', status: 'Approved', sevadarId: 'sevadar_gurdeep', sevadarName: 'Gurdeep Singh' },
          TXN10003: { id: 'TXN10003', amount: 2500, sevaType: 'Water', date: '2026-06-05', status: 'Pending', sevadarId: 'sevadar_gurdeep', sevadarName: 'Gurdeep Singh' },
        };
        set(ref(db, 'donations'), defaults);
        return;
      }
      setDonations(Object.values(snap.val()));
      markDone();
    });

    const unsubExpenses = onValue(ref(db, 'expenses'), (snap) => {
      if (!snap.exists()) {
        const defaults = {
          EXP101: { id: 'EXP101', amount: 12000, category: 'Kitchen', description: 'Langar Groceries', currency: 'INR', date: '2026-06-02' },
          EXP102: { id: 'EXP102', amount: 4500, category: 'Maintenance', description: 'Plumbing Repairs', currency: 'INR', date: '2026-06-04' },
          EXP103: { id: 'EXP103', amount: 1500, category: 'Water', description: 'Drinking Water Cans', currency: 'INR', date: '2026-06-06' },
        };
        set(ref(db, 'expenses'), defaults);
        return;
      }
      setExpenses(Object.values(snap.val()));
      markDone();
    });

    const unsubNotifs = onValue(ref(db, 'notifications'), (snap) => {
      if (!snap.exists()) {
        const defaults = {
          NOT101: { id: 'NOT101', title: 'Sunday Langar Seva', description: 'Special volunteer drive for Sunday langar prep starting at 6 AM.', image: '', targetUserId: 'all', timestamp: '2026-06-07T10:00:00Z' },
          NOT102: { id: 'NOT102', title: 'Monthly Expense Audit', description: 'Please submit all expense receipts by the end of the week.', image: '', targetUserId: 'admin', timestamp: '2026-06-08T09:00:00Z' },
        };
        set(ref(db, 'notifications'), defaults);
        return;
      }
      setNotifications(Object.values(snap.val()));
      markDone();
    });

    const unsubSevaLogs = onValue(ref(db, 'sevaLogs'), (snap) => {
      setSevaLogs(snap.exists() ? Object.values(snap.val()) : []);
      markDone();
    });

    const unsubFeedback = onValue(ref(db, 'feedback'), (snap) => {
      setFeedbackList(snap.exists() ? Object.values(snap.val()) : []);
      markDone();
    });

    return () => {
      unsubUsers();
      unsubDonations();
      unsubExpenses();
      unsubNotifs();
      unsubSevaLogs();
      unsubFeedback();
    };
  }, []);

  // Persist device preferences to localStorage
  useEffect(() => {
    localStorage.setItem('seva_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('seva_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('seva_theme', theme);
    const root = document.documentElement;
    if (theme === 'sevak') {
      root.style.setProperty('--color-primary', '#EF6C00');
      root.style.setProperty('--color-primary-container', '#FFE0B2');
      root.style.setProperty('--color-secondary', '#5D4037');
    } else if (theme === 'admin') {
      root.style.setProperty('--color-primary', '#00695C');
      root.style.setProperty('--color-primary-container', '#B2DFDB');
      root.style.setProperty('--color-secondary', '#455A64');
    } else {
      root.style.setProperty('--color-primary', '#4f378a');
      root.style.setProperty('--color-primary-container', '#e1d4fd');
      root.style.setProperty('--color-secondary', '#63597c');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('seva_dark_mode', darkMode ? 'true' : 'false');
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('seva_font_settings', JSON.stringify(fontSettings));
    const root = document.documentElement;
    const headingMap = {
      'source-serif-4': "'Source Serif 4', serif",
      'playfair': "'Playfair Display', serif",
      'inter': "'Inter', sans-serif",
      'poppins': "'Poppins', sans-serif",
    };
    const bodyMap = {
      'work-sans': "'Work Sans', sans-serif",
      'inter': "'Inter', sans-serif",
      'nunito': "'Nunito', sans-serif",
      'roboto': "'Roboto', sans-serif",
    };
    const scaleMap = { small: '14px', medium: '16px', large: '18px' };
    root.style.setProperty('--font-headline-md', headingMap[fontSettings.headingFamily]);
    root.style.setProperty('--font-headline-sm', headingMap[fontSettings.headingFamily]);
    root.style.setProperty('--font-body-md', bodyMap[fontSettings.bodyFamily]);
    root.style.setProperty('--font-label-md', bodyMap[fontSettings.bodyFamily]);
    root.style.setProperty('--font-label-sm', bodyMap[fontSettings.bodyFamily]);
    root.style.fontSize = scaleMap[fontSettings.scale];
  }, [fontSettings]);

  // --- Auth ---
  const login = async (email, password) => {
    if (email.toLowerCase() === 'superadmin@sevaportal.org' && password === 'admin123') {
      const superUser = { id: 'super_admin_global', name: 'Super Administrator', email, role: 'superadmin' };
      setCurrentUser(superUser);
      return { success: true, user: superUser };
    }

    // Use in-memory list if loaded; fall back to a direct Firebase read if still empty (slow connection / first load)
    let list = usersList;
    if (list.length === 0) {
      const snap = await get(ref(db, 'users'));
      if (snap.exists()) list = Object.values(snap.val());
    }

    const user = list.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, message: 'No account found with this email.' };
    if (user.status === 'pending') return { success: false, message: 'Your registration is pending admin approval.' };
    if (user.status === 'rejected') return { success: false, message: 'Your account has been suspended. Please contact an admin.' };
    if (user.password !== password) return { success: false, message: 'Incorrect password.' };

    setCurrentUser(user);
    return { success: true, user };
  };

  const logout = () => setCurrentUser(null);

  // --- User Management ---
  const registerUser = async (userData) => {
    if (!userData.password || userData.password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters.' };
    }

    const exists = usersList.some(
      u => u.email.toLowerCase() === userData.email.toLowerCase() && u.role === userData.role
    );
    if (exists) return { success: false, message: 'Email already registered for this role.' };

    const newUser = {
      id: `${userData.role}_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      password: userData.password,
      status: 'pending',
      joinedDate: new Date().toISOString().split('T')[0],
      ...userData.extra,
    };

    await set(ref(db, `users/${newUser.id}`), newUser);
    return { success: true, user: newUser };
  };

  const approveUser = (id) => update(ref(db, `users/${id}`), { status: 'approved' });
  const rejectUser = (id) => update(ref(db, `users/${id}`), { status: 'rejected' });

  // --- Donations ---
  const addDonation = async (donationData) => {
    const newDonation = {
      id: `TXN${Math.floor(10000 + Math.random() * 90000)}`,
      amount: parseFloat(donationData.amount),
      sevaType: donationData.sevaType,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
      sevadarId: currentUser ? currentUser.id : 'sevadar_guest',
      sevadarName: currentUser ? currentUser.name : 'Guest Sevadar',
    };

    await set(ref(db, `donations/${newDonation.id}`), newDonation);
    return { success: true, donation: newDonation };
  };

  const approveDonation = async (id) => {
    const donation = donations.find(d => d.id === id);
    if (!donation) return;

    await update(ref(db, `donations/${id}`), { status: 'Approved' });

    const sevadar = usersList.find(u => u.id === donation.sevadarId);
    if (sevadar) {
      await update(ref(db, `users/${sevadar.id}`), {
        donationsCount: (sevadar.donationsCount || 0) + 1,
        sevaHours: (sevadar.sevaHours || 0) + Math.max(2, Math.floor(donation.amount / 1000)),
      });
    }
  };

  // --- Expenses ---
  const addExpense = async (expenseData) => {
    const newExpense = {
      id: `EXP${Math.floor(100 + Math.random() * 900)}`,
      amount: parseFloat(expenseData.amount),
      category: expenseData.category,
      description: expenseData.description,
      currency: expenseData.currency || 'INR',
      date: new Date().toISOString().split('T')[0],
      loggedBy: currentUser?.name || 'Unknown',
      loggedById: currentUser?.id || '',
    };

    await set(ref(db, `expenses/${newExpense.id}`), newExpense);
    return { success: true, expense: newExpense };
  };

  // --- Seva Logs ---
  const addSevaLog = async (logData) => {
    const id = `SEVA${Date.now()}`;
    const newLog = {
      id,
      userId: currentUser?.id || '',
      userName: currentUser?.name || 'Unknown',
      userRole: currentUser?.role || '',
      category: logData.category,
      hours: parseFloat(logData.hours),
      date: logData.date || new Date().toISOString().split('T')[0],
      description: logData.description || '',
      timestamp: new Date().toISOString(),
    };
    await set(ref(db, `sevaLogs/${id}`), newLog);
    // Update cumulative sevaHours on the user record
    if (currentUser?.id) {
      const current = currentUser.sevaHours || 0;
      await update(ref(db, `users/${currentUser.id}`), { sevaHours: current + newLog.hours });
    }
    return { success: true, log: newLog };
  };

  // --- Feedback ---
  const addFeedback = async (feedbackData) => {
    const id = `FB${Date.now()}`;
    const entry = {
      id,
      type: feedbackData.type, // 'feedback' | 'feature'
      text: feedbackData.text,
      userId: currentUser?.id || '',
      userName: currentUser?.name || 'Unknown',
      userRole: currentUser?.role || '',
      timestamp: new Date().toISOString(),
      status: 'open',
    };
    await set(ref(db, `feedback/${id}`), entry);
    return { success: true, entry };
  };

  // --- Profile Picture ---
  const updateProfilePicture = async (base64String) => {
    if (!currentUser?.id || currentUser.role === 'superadmin') return;
    await update(ref(db, `users/${currentUser.id}`), { profilePic: base64String });
    const updated = { ...currentUser, profilePic: base64String };
    setCurrentUser(updated);
    localStorage.setItem('seva_current_user', JSON.stringify(updated));
  };

  // --- Notifications ---
  const addNotification = async (notifData) => {
    const newNotif = {
      id: `NOT${Math.floor(100 + Math.random() * 900)}`,
      title: notifData.title,
      description: notifData.description,
      image: notifData.image || '',
      targetUserId: notifData.targetUserId || 'all',
      timestamp: new Date().toISOString(),
    };

    await set(ref(db, `notifications/${newNotif.id}`), newNotif);
    return { success: true, notification: newNotif };
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      usersList,
      donations,
      expenses,
      notifications,
      sevaLogs,
      feedbackList,
      language,
      theme,
      darkMode,
      fontSettings,
      loading,
      sidebarOpen,
      setSidebarOpen,
      readNotifIds,
      markNotifRead,
      markAllNotifsRead,
      setCurrentUser,
      setLanguage,
      setTheme,
      setDarkMode,
      setFontSettings,
      login,
      logout,
      registerUser,
      approveUser,
      rejectUser,
      addDonation,
      approveDonation,
      addExpense,
      addSevaLog,
      addFeedback,
      addNotification,
      updateProfilePicture,
    }}>
      {children}
    </AppContext.Provider>
  );
};
