
import React, { useContext, useState } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { Globe, Lock, User, ShieldCheck } from 'lucide-react';

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const { lang, setLang, dir } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-slate-900 font-sans">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=5" 
          className="w-full h-full object-cover" 
          alt="background"
        />
      </div>
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-slate-600/20 blur-[120px] rounded-full"></div>

      {/* Language Switcher Top Corner */}
      <div className="absolute top-6 right-6 z-20">
        <button 
          onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
          className="flex items-center gap-2 px-4 py-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg transition-all border border-white/10"
        >
          <Globe size={18} />
          <span className="font-medium">{t.switchLang}</span>
        </button>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md px-6 animate-in fade-in zoom-in duration-500">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-10 border border-slate-200">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-4xl mb-4 shadow-lg shadow-blue-500/30">
              N
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">{t.appName}</h1>
            <p className="text-slate-500">{t.login}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">{t.username}</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none text-slate-400`}>
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  required
                  className={`w-full ${dir === 'rtl' ? 'pr-12' : 'pl-12'} py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
                  placeholder="admin@agency.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">{t.password}</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none text-slate-400`}>
                  <Lock size={20} />
                </div>
                <input 
                  type="password" 
                  required
                  className={`w-full ${dir === 'rtl' ? 'pr-12' : 'pl-12'} py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : t.login}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <a href="#" className="text-blue-600 hover:underline text-sm font-medium">{t.requestAccount}</a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-xs text-center">
          <ShieldCheck size={14} />
          <span>{t.securityMessage}</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
