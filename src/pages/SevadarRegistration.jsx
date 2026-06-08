import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import Navbar from '../components/Navbar';

export default function SevadarRegistration() {
  const { registerUser, language } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [userId, setUserId] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const res = await registerUser({
      name,
      email,
      password,
      role: 'sevadar',
      extra: {
        userId,
        phone,
        address,
        sevaHours: 0,
        visits: 0,
        donationsCount: 0
      }
    });

    if (res.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 4000);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-tertiary rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-24 w-64 h-64 bg-primary-container rounded-full blur-3xl"></div>
        </div>

        <div className="w-full max-w-4xl grid md:grid-cols-12 gap-6 relative z-10 text-left items-center">
          {/* Left Visual Info */}
          <div className="md:col-span-5 hidden md:flex flex-col justify-center gap-6 pr-6">
            <h1 className="text-3xl font-bold font-headline-md text-on-surface leading-tight">
              {language === 'en' ? 'Welcome to the Seva Community' : 'सेवा समुदाय में आपका स्वागत है'}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {language === 'en' 
                ? 'Join our dedicated team of volunteers. Your contribution helps us maintain the spirit of selfless service and community welfare.'
                : 'स्वयंसेवकों की हमारी समर्पित टीम में शामिल हों। आपका योगदान हमें निस्वार्थ सेवा और सामुदायिक कल्याण की भावना बनाए रखने में मदद करता है।'}
            </p>
            <div className="aspect-square rounded-xl overflow-hidden shadow-xl border-4 border-surface shadow-primary/10">
              <img 
                alt="Seva Context" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmmiNNbOAXzEf_e4D4dkVzDMk2_WitfStIqjg-TsERpu_xIIQRABd2c2yyQCU4iNlLsXMHQronQDemzVixzIFK8LmlibGPGKg98nSc4mqfntTaLvBnzyrg15qEH7T2t6fH_6xZ8Fs6nw1j6_88YjOELsAKm-vUMckjFRJe6rzBBtUPVlEgCPc6Uwpcy8wSwB6gaWuf1136PfU0Dw1KDtJ_3zWy5-vlKiIhwgwuNzMmDD2x0RcN8KPMfwo4HGqKgEKaiun5YiSalhf5"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="md:col-span-7 w-full">
            <div className="bg-surface-container-low dark:bg-surface-container p-6 md:p-8 rounded-xl shadow-sm border border-outline-variant">
              <div className="mb-6">
                <h2 className="text-2xl font-bold font-headline-sm text-tertiary mb-1">
                  {language === 'en' ? 'Sevadar Registration' : 'सेवादार पंजीकरण'}
                </h2>
                <div className="h-1 w-16 bg-tertiary-container rounded-full"></div>
              </div>

              {success ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 p-6 rounded-xl text-center space-y-4">
                  <span className="material-symbols-outlined text-4xl text-emerald-500 animate-bounce">check_circle</span>
                  <h3 className="text-lg font-bold">
                    {language === 'en' ? 'Registration Submitted!' : 'पंजीकरण जमा कर दिया गया!'}
                  </h3>
                  <p className="text-xs leading-relaxed">
                    {language === 'en'
                      ? 'Your registration details have been submitted for Admin approval. You will be redirected to the login page shortly.'
                      : 'आपका पंजीकरण विवरण एडमिन के अनुमोदन के लिए भेज दिया गया है। जल्द ही आपको लॉगिन पृष्ठ पर भेज दिया जाएगा।'}
                  </p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  {error && (
                    <div className="bg-error-container text-on-error-container p-3 rounded-lg text-xs font-semibold flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Full Name' : 'पूरा नाम'}
                      </label>
                      <input 
                        className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface" 
                        placeholder={language === 'en' ? 'Enter your name' : 'अपना नाम दर्ज करें'}
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Desired User ID' : 'वांछित यूजर आईडी'}
                      </label>
                      <input 
                        className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface" 
                        placeholder="e.g. sev_108"
                        type="text"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Phone Number' : 'फोन नंबर'}
                      </label>
                      <div className="flex items-center bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg px-3 gap-2">
                        <span className="text-on-surface-variant text-sm">+91</span>
                        <input 
                          className="w-full py-3 border-none focus:ring-0 bg-transparent text-sm outline-none text-on-surface" 
                          placeholder="9876543210"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Email ID' : 'ईमेल आईडी'}
                      </label>
                      <input 
                        className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface" 
                        placeholder="name@example.com"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-on-surface-variant">
                      {language === 'en' ? 'Residential Address' : 'आवासीय पता'}
                    </label>
                    <textarea
                      className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface resize-none"
                      placeholder={language === 'en' ? 'Enter full address' : 'पूरा पता दर्ज करें'}
                      rows="3"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Password' : 'पासवर्ड'}
                      </label>
                      <input
                        className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface"
                        placeholder={language === 'en' ? 'Min. 6 characters' : 'कम से कम 6 अक्षर'}
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Confirm Password' : 'पासवर्ड की पुष्टि करें'}
                      </label>
                      <input
                        className="p-3 bg-surface dark:bg-surface-container-high border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-tertiary outline-none text-on-surface"
                        placeholder={language === 'en' ? 'Re-enter password' : 'पासवर्ड दोबारा दर्ज करें'}
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-tertiary-fixed/30 rounded-lg border-l-4 border-tertiary">
                    <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                    <p className="text-xs font-medium text-on-tertiary-fixed-variant leading-relaxed">
                      {language === 'en'
                        ? 'Note: Your registration requires Admin approval. You will receive an email/SMS once your account is activated.'
                        : 'नोट: आपके पंजीकरण के लिए एडमिन की मंजूरी आवश्यक है। आपका खाता सक्रिय होने पर आपको ईमेल/एसएमएस प्राप्त होगा।'}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full h-12 bg-tertiary hover:bg-[#594400] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer active:scale-95 text-sm"
                    >
                      <span>{language === 'en' ? 'Register as Sevadar' : 'सेवादार के रूप में पंजीकरण करें'}</span>
                      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                  </div>

                  <div className="text-center pt-2">
                    <button 
                      type="button" 
                      onClick={() => navigate('/')}
                      className="text-xs text-tertiary font-bold hover:underline"
                    >
                      {language === 'en' ? 'Back to Login' : 'लॉगिन पर वापस जाएं'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center border-t border-outline-variant bg-surface-container-low dark:bg-surface-container">
        <p className="text-xs text-on-surface-variant">© 2026 Seva Management Systems. Dedicated to Service.</p>
      </footer>
    </div>
  );
}
