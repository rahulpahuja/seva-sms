import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';

export default function AdminRegistration() {
  const { registerUser, language } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [userId, setUserId] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [center, setCenter] = useState('Global HQ');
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
      role: 'admin',
      extra: {
        userId,
        phone,
        center,
        status: 'pending'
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
      
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          {/* Left Side Visual Info */}
          <div className="hidden lg:flex lg:col-span-7 flex-col gap-6">
            <div className="rounded-xl overflow-hidden shadow-lg h-[500px] relative">
              <img 
                alt="Admin Portal" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTt2N6KFLez2jbYVNo6LF1j9GBNR4o6UjtSvUg-tqR3-cxm1X32P2rDM0t8DVSEjL-B9a-Nj8s3zh95HjxQDnqLpkBRU18kSs8uj4_5NzP7AGvK8ZPr2xidIxNo6HOvKW-23hV8B-McJMP1d7w30HXeD1g-5VRCcDJvdVixC1vh9eKhb02HKN_ghQXnnbxJTFM7Vn91hGK8W6zW-GFHPc2eMTqHIL2G1DOPy8r8pBalljlX4kUavulrB2gk749qFcow5RqhNVKS1fy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8">
                <div className="text-on-primary">
                  <h2 className="text-2xl font-bold font-headline-md mb-2">
                    {language === 'en' ? 'Empowering Community Leaders' : 'सामुदायिक नेताओं का सशक्तिकरण'}
                  </h2>
                  <p className="text-sm opacity-90 max-w-md">
                    {language === 'en' 
                      ? 'Manage volunteers, logistics, and service logs with our professional administrative suite designed for selfless service.'
                      : 'स्वैच्छिक सेवा के लिए डिज़ाइन किए गए हमारे प्रशासनिक सुइट के साथ स्वयंसेवकों और लॉजिस्टिक्स का प्रबंधन करें।'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white dark:bg-surface-dim p-6 md:p-8 rounded-xl shadow-sm border border-outline-variant indicator-strip-primary indicator-strip">
              <header className="mb-6">
                <h1 className="text-2xl font-bold font-headline-sm text-on-surface">
                  {language === 'en' ? 'Admin Registration' : 'प्रशासक (एडमिन) पंजीकरण'}
                </h1>
                <p className="text-xs text-on-surface-variant mt-1">
                  {language === 'en' ? 'Apply for administrative access to SevaPortal' : 'सेवापोर्टल के लिए प्रशासनिक पहुंच का आवेदन करें'}
                </p>
              </header>

              {success ? (
                <div className="bg-purple-50 dark:bg-purple-950/20 border border-primary text-primary dark:text-primary-fixed-dim p-6 rounded-xl text-center space-y-4">
                  <span className="material-symbols-outlined text-4xl text-primary animate-bounce">check_circle</span>
                  <h3 className="text-lg font-bold">
                    {language === 'en' ? 'Application Submitted!' : 'आवेदन जमा हो गया!'}
                  </h3>
                  <p className="text-xs leading-relaxed">
                    {language === 'en'
                      ? 'Your admin registration request requires Super Admin approval. You will receive an email notice when it is activated.'
                      : 'आपके एडमिन पंजीकरण अनुरोध के लिए सुपर एडमिन की स्वीकृति आवश्यक है। सक्रिय होने पर आपको सूचित किया जाएगा।'}
                  </p>
                </div>
              ) : (
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                  {error && (
                    <div className="bg-error-container text-on-error-container p-3 rounded-lg text-xs font-semibold flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-on-surface-variant">
                      {language === 'en' ? 'Full Name' : 'पूरा नाम'}
                    </label>
                    <input 
                      className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                      placeholder={language === 'en' ? 'Enter full name' : 'पूरा नाम दर्ज करें'}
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
                      className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                      placeholder="e.g. adm_delhi"
                      type="text"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Phone Number' : 'फोन नंबर'}
                      </label>
                      <div className="flex items-center bg-surface dark:bg-surface-container border border-outline-variant rounded-lg px-3 gap-2">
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
                        className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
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
                      {language === 'en' ? 'Institutional Center' : 'संस्थागत केंद्र'}
                    </label>
                    <select 
                      className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                      value={center}
                      onChange={(e) => setCenter(e.target.value)}
                    >
                      <option value="Global HQ">Global HQ</option>
                      <option value="North Regional Center">North Regional Center</option>
                      <option value="West Regional Center">West Regional Center</option>
                      <option value="South Regional Center">South Regional Center</option>
                      <option value="East Regional Center">East Regional Center</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        {language === 'en' ? 'Password' : 'पासवर्ड'}
                      </label>
                      <input
                        className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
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
                        className="p-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        placeholder={language === 'en' ? 'Re-enter password' : 'पासवर्ड दोबारा दर्ज करें'}
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-primary-fixed/30 rounded-lg border-l-4 border-primary">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                    <p className="text-xs font-medium text-on-primary-fixed-variant leading-relaxed">
                      {language === 'en'
                        ? 'Note: Your registration requires Super Admin approval. You will receive an email once your account is activated.'
                        : 'नोट: आपके पंजीकरण के लिए सुपर एडमिन की स्वीकृति आवश्यक है। सक्रिय होने पर आपको सूचित किया जाएगा।'}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full h-12 bg-primary text-on-primary font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer active:scale-95 text-sm"
                    >
                      <span>{language === 'en' ? 'Register as Admin' : 'एडमिन के रूप में पंजीकरण करें'}</span>
                      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                  </div>

                  <div className="text-center pt-2">
                    <button 
                      type="button" 
                      onClick={() => navigate('/')}
                      className="text-xs text-primary font-bold hover:underline"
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
