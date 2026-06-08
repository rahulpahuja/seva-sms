import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.36, ease: 'easeOut' } },
};

const TABS = [
  { id: 'feedback', label: 'Share Feedback',     icon: 'rate_review', color: 'bg-primary',      desc: "Tell us what you think about the portal — what works well, what's confusing, or how we can improve your experience." },
  { id: 'feature',  label: 'Request a Feature', icon: 'lightbulb',   color: 'bg-seva-saffron', desc: "Have an idea for a new feature? Describe it here and we'll review it with the team." },
];

// Check browser support for Web Speech API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function FeedbackPage() {
  const { addFeedback, feedbackList, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState('feedback');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Mic state
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Reset form when switching tabs
    setText('');
    setSubmitted(false);
    setMicError('');
    stopListening();
  }, [activeTab]);

  // Clean up on unmount
  useEffect(() => () => stopListening(), []);

  const stopListening = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (_) {}
      recognitionRef.current = null;
    }
    setListening(false);
  };

  const toggleMic = () => {
    if (listening) {
      stopListening();
      return;
    }
    if (!SpeechRecognition) {
      setMicError('Your browser does not support microphone input. Please type your message.');
      return;
    }
    setMicError('');
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;

    let finalTranscript = text;

    recognition.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          finalTranscript += e.results[i][0].transcript + ' ';
        } else {
          interim = e.results[i][0].transcript;
        }
      }
      setText(finalTranscript + interim);
    };

    recognition.onerror = (e) => {
      if (e.error === 'not-allowed') setMicError('Microphone permission denied. Please allow access in your browser settings.');
      else setMicError('Microphone error. Please try again or type your message.');
      stopListening();
    };

    recognition.onend = () => {
      setText(finalTranscript.trim());
      setListening(false);
      recognitionRef.current = null;
    };

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    stopListening();
    setSubmitting(true);
    await addFeedback({ type: activeTab, text: text.trim() });
    setSubmitting(false);
    setSubmitted(true);
    setText('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  const myHistory = feedbackList
    .filter(f => f.userId === currentUser?.id)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const tab = TABS.find(t => t.id === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <motion.main
          className="flex-1 md:ml-64 px-4 sm:px-6 py-5 w-full"
          initial="initial" animate="animate" variants={pageVariants}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-base">forum</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-on-background">Feedback & Ideas</h1>
            </div>
            <p className="text-xs text-on-surface-variant ml-11">Your voice helps us improve Seva Portal for everyone.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left — Form */}
            <motion.div variants={fadeUp} className="lg:col-span-2 space-y-4">
              {/* Tab switcher */}
              <div className="flex gap-2 p-1 bg-surface-container rounded-2xl w-fit">
                {TABS.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === t.id
                        ? 'bg-surface-container-lowest dark:bg-surface shadow-sm text-on-surface'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-base ${activeTab === t.id ? 'text-primary' : ''}`}>{t.icon}</span>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Form card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm"
                >
                  {/* Card header */}
                  <div className={`flex items-center gap-3 px-5 py-3.5 border-b border-outline-variant ${activeTab === 'feedback' ? 'bg-primary/5' : 'bg-seva-saffron/5'}`}>
                    <span className={`material-symbols-outlined text-lg ${activeTab === 'feedback' ? 'text-primary' : 'text-seva-saffron'}`}>{tab.icon}</span>
                    <div>
                      <h2 className="font-bold text-on-surface text-sm">{tab.label}</h2>
                      <p className="text-xs text-on-surface-variant mt-0.5">{tab.desc}</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    {/* Success banner */}
                    <AnimatePresence>
                      {submitted && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                          className="flex items-center gap-2.5 px-4 py-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-400 rounded-xl text-emerald-800 dark:text-emerald-300 text-sm font-semibold"
                        >
                          <span className="material-symbols-outlined text-base">check_circle</span>
                          {activeTab === 'feedback' ? 'Thank you! Your feedback has been submitted.' : "Feature request submitted! We'll review it."}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Textarea + Mic */}
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-2">
                        {activeTab === 'feedback' ? 'Your feedback' : "Describe the feature you'd like"}
                      </label>
                      <div className="relative">
                        <textarea
                          rows={6}
                          value={text}
                          onChange={e => setText(e.target.value)}
                          placeholder={
                            activeTab === 'feedback'
                              ? "e.g. The donation form is confusing — it's not clear what \"Seva Type\" means…"
                              : 'e.g. It would be great if admins could export sevadar attendance as a CSV…'
                          }
                          className="w-full px-4 py-3 bg-surface dark:bg-surface-container border border-outline-variant rounded-xl text-sm text-on-surface focus:ring-2 focus:ring-primary outline-none resize-none pr-14 transition-shadow"
                          required
                        />
                        {/* Mic button overlaid in textarea */}
                        <motion.button
                          type="button"
                          onClick={toggleMic}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.93 }}
                          title={listening ? 'Stop recording' : 'Speak your message'}
                          className={`absolute bottom-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center shadow-sm cursor-pointer transition-colors ${
                            listening
                              ? 'bg-error text-on-error animate-pulse'
                              : 'bg-primary/10 text-primary hover:bg-primary/20'
                          }`}
                        >
                          <span className="material-symbols-outlined text-base">
                            {listening ? 'stop_circle' : 'mic'}
                          </span>
                        </motion.button>
                      </div>

                      {/* Listening indicator */}
                      <AnimatePresence>
                        {listening && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="mt-2 flex items-center gap-2 text-xs text-error font-semibold"
                          >
                            <span className="w-2 h-2 rounded-full bg-error animate-ping inline-block" />
                            Listening… speak now. Tap the mic again to stop.
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {micError && (
                        <p className="mt-2 text-xs text-error font-medium">{micError}</p>
                      )}

                      <p className="mt-1.5 text-[10px] text-on-surface-variant">
                        {SpeechRecognition
                          ? 'You can type or use the mic button to dictate your message.'
                          : 'Mic input not supported in this browser — please type your message.'}
                      </p>
                    </div>

                    {/* Char count + Submit */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium ${text.length > 1000 ? 'text-error' : 'text-on-surface-variant'}`}>
                        {text.length} / 1000 characters
                      </span>
                      <motion.button
                        type="submit"
                        disabled={submitting || !text.trim() || text.length > 1000}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className={`flex items-center gap-2 px-5 py-2.5 font-semibold rounded-xl text-sm cursor-pointer shadow-sm transition-opacity ${
                          activeTab === 'feedback'
                            ? 'bg-primary text-on-primary'
                            : 'bg-seva-saffron text-white'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {submitting ? (
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        ) : (
                          <span className="material-symbols-outlined text-base">send</span>
                        )}
                        {submitting ? 'Submitting…' : 'Submit'}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Right — My history */}
            <motion.div variants={fadeUp} className="space-y-4">
              <div className="bg-surface-container-lowest dark:bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-outline-variant">
                  <h3 className="font-bold text-on-surface text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-lg">history</span>
                    My Submissions
                    <span className="text-xs font-semibold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">{myHistory.length}</span>
                  </h3>
                </div>
                <div className="divide-y divide-outline-variant/60">
                  {myHistory.length === 0 ? (
                    <div className="py-10 flex flex-col items-center gap-2 text-on-surface-variant px-4">
                      <span className="material-symbols-outlined text-3xl opacity-30">inbox</span>
                      <p className="text-xs text-center">No submissions yet. Share your first feedback above.</p>
                    </div>
                  ) : (
                    myHistory.map((f, i) => (
                      <motion.div
                        key={f.id}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="px-5 py-3.5"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            f.type === 'feedback'
                              ? 'bg-primary/10 text-primary'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                          }`}>
                            {f.type === 'feedback' ? 'Feedback' : 'Feature Request'}
                          </span>
                          <span className="text-[10px] text-on-surface-variant ml-auto">
                            {new Date(f.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface leading-relaxed line-clamp-3">{f.text}</p>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Info card */}
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-lg mt-0.5">info</span>
                  <div>
                    <p className="text-xs font-bold text-on-surface mb-1">How it works</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Feedback and feature requests are reviewed by admins. Popular requests get prioritised. Your name is visible to admins only.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
