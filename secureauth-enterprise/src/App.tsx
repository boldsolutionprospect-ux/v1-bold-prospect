import { useState, useEffect } from 'react';
import { LoginCard } from './components/LoginCard';
import { LoginHero } from './components/LoginHero';
import { TwoFactorModal } from './components/TwoFactorModal';
import { Dashboard } from './components/Dashboard';
import { AuthService } from './application/AuthService';
import { EventBus } from './domain/EventBus';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [is2FAModalOpen, setIs2FAModalOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'error' | 'success' | 'info' } | null>(null);

  useEffect(() => {
    // Session listener (Supabase Real-time Auth)
    const subscription = AuthService.onAuthStateChange((user) => {
      if (user) {
        setUser(user);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    });

    // Listen to domain events
    const handle2FARequired = (data: { email: string }) => {
      setUserEmail(data.email);
      setIs2FAModalOpen(true);
      showToast('Código de verificação enviado.', 'info');
    };

    const handleAuthSuccess = (data: { user: any }) => {
      setIs2FAModalOpen(false);
      setUser(data.user);
      setIsAuthenticated(true);
      showToast(`Bem-vindo, ${data.user.email}!`, 'success');
      console.log('Auth Success:', data.user);
    };

    const handleLogout = () => {
      setUser(null);
      setIsAuthenticated(false);
      showToast('Sessão encerrada.', 'info');
    };

    EventBus.on('auth:2fa_required', handle2FARequired);
    EventBus.on('auth:success', handleAuthSuccess);
    EventBus.on('auth:logout', handleLogout);

    return () => {
      subscription.unsubscribe();
      EventBus.off('auth:2fa_required', handle2FARequired);
      EventBus.off('auth:success', handleAuthSuccess);
      EventBus.off('auth:logout', handleLogout);
    };
  }, []);

  const showToast = (msg: string, type: 'error' | 'success' | 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="split-layout"
          >
            <LoginHero />

            <LoginCard 
              onLoading={setIsLoading} 
              onError={(msg) => showToast(msg, 'error')} 
            />

            <TwoFactorModal 
              isOpen={is2FAModalOpen}
              email={userEmail}
              onLoading={setIsLoading}
              onError={(msg) => showToast(msg, 'error')}
            />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Dashboard user={user} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/50 backdrop-blur-[2px] flex items-center justify-center"
          >
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border backdrop-blur-md ${
              toast.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-600' : 
              toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600' : 
              'bg-white/80 border-slate-200 text-slate-600'
            }`}
          >
            {toast.type === 'error' && <AlertCircle className="w-5 h-5" />}
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
            <span className="font-medium">{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

