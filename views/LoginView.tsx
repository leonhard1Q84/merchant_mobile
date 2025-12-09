
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { Button } from '../components/Shared';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const { t, language, setLanguage } = useTranslation();
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'demo' && password === '888888') {
      onLogin();
    } else {
      setError(t('login.error'));
    }
  };

  return (
    <div className="flex flex-col h-screen bg-brand-600 items-center justify-center p-6 relative">
       
       <button 
            onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
            className="absolute top-6 right-6 bg-white/20 p-2 rounded-full text-white text-xs font-bold w-10 h-10 flex items-center justify-center hover:bg-white/30 transition-colors z-10"
        >
            {language === 'en' ? 'ZH' : 'EN'}
        </button>

       <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          <div className="text-center mb-8">
              {/* Updated Logo Section */}
              <div className="mx-auto mb-4">
                  <span className="text-3xl font-extrabold text-brand-600 tracking-tight">FleetEdge</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{t('login.title')}</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('login.user')}</label>
                  <input 
                    type="text" 
                    value={username} 
                    onChange={e => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('login.pass')}</label>
                  <input 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
              </div>
              
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              
              <Button type="submit" fullWidth>{t('login.btn')}</Button>
          </form>
       </div>
       <p className="text-white/60 text-sm mt-8">FleetEdge Dispatch System v2.1</p>
    </div>
  );
};

export default LoginView;
