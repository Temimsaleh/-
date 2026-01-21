
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Language } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewsEditor from './pages/NewsEditor';
import Review from './pages/Review';
import Archive from './pages/Archive';
import Production from './pages/Production';
import UserManagement from './pages/UserManagement';
import Layout from './components/Layout';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  dir: 'rtl' | 'ltr';
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'ar',
  setLang: () => {},
  dir: 'rtl'
});

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir: lang === 'ar' ? 'rtl' : 'ltr' }}>
      <HashRouter>
        {!isAuthenticated ? (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        ) : (
          <Layout onLogout={handleLogout}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/news" element={<Archive />} />
              <Route path="/editor" element={<NewsEditor />} />
              <Route path="/review/:id" element={<Review />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/production" element={<Production />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        )}
      </HashRouter>
    </LanguageContext.Provider>
  );
};

export default App;
