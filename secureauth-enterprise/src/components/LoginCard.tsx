import React, { useState } from 'react';
import { ArrowRight, Chrome, User, Mail, Lock, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Email, Password } from '../domain/ValueObjects';
import { AuthService } from '../application/AuthService';

interface LoginCardProps {
    onLoading: (isLoading: boolean) => void;
    onError: (msg: string) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onLoading, onError }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [remember, setRemember] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!isLogin && password !== confirmPassword) {
                throw new Error('As senhas não coincidem.');
            }

            const emailVO = new Email(email);
            const passwordVO = new Password(password);

            onLoading(true);
            if (isLogin) {
                await AuthService.login(emailVO, passwordVO);
            } else {
                await AuthService.register(emailVO, passwordVO, fullName, phone);
                setIsLogin(true);
                alert('Cadastro realizado com sucesso! Por favor, faça login.');
            }
        } catch (err: any) {
            onError(err.message);
        } finally {
            onLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        AuthService.handleGoogleOAuth();
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setEmail('');
        setPassword('');
        setFullName('');
        setPhone('');
        setConfirmPassword('');
    };

    return (
        <div className="form-side">
            <div className="max-w-md w-full mx-auto mt-4 lg:mt-8">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={isLogin ? 'login' : 'signup'}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">
                            {isLogin ? 'Bem-vindo de volta' : 'Criar Conta'}
                        </h2>
                        <p className="text-slate-500 mb-8">
                            {isLogin ? 'Acesse seu painel de prospecção.' : 'Junte-se à Bold Solution para começar.'}
                        </p>

                        <button 
                            onClick={handleGoogleLogin}
                            className="btn-google group mb-6"
                        >
                            <Chrome className="w-5 h-5 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                            {isLogin ? 'Entrar com Google' : 'Cadastrar com Google'}
                        </button>

                        <div className="relative mb-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200"></div>
                            </div>
                            <div className="relative flex justify-start text-xs uppercase">
                                <span className="bg-white pr-4 text-slate-400 font-semibold tracking-wider">
                                    Ou continue com e-mail
                                </span>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-1"
                                >
                                    <label className="input-label">Nome Completo</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                        <input 
                                            type="text"
                                            className="form-input pl-11"
                                            placeholder="Seu nome"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            required={!isLogin}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-1"
                                >
                                    <label className="input-label">Número para Contato</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                        <input 
                                            type="tel"
                                            className="form-input pl-11"
                                            placeholder="(00) 00000-0000"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            required={!isLogin}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            <div className="space-y-1">
                                <label className="input-label">Endereço de E-mail</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <input 
                                        type="email"
                                        className="form-input pl-11"
                                        placeholder="nome@empresa.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between items-center">
                                    <label className="input-label mb-0">Senha</label>
                                    {isLogin && (
                                        <a href="#" className="text-[11px] font-bold text-primary hover:underline">Esqueceu a senha?</a>
                                    )}
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <input 
                                        type="password"
                                        className="form-input pl-11"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-1"
                                >
                                    <label className="input-label">Confirmar Senha</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                        <input 
                                            type="password"
                                            className="form-input pl-11"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required={!isLogin}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {isLogin && (
                                <div className="flex items-center gap-3 py-2">
                                    <input 
                                        type="checkbox" 
                                        id="remember"
                                        checked={remember}
                                        onChange={(e) => setRemember(e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                                    />
                                    <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">
                                        Lembrar deste dispositivo
                                    </label>
                                </div>
                            )}

                            <button type="submit" className="btn-submit mt-4">
                                {isLogin ? 'Entrar' : 'Realizar Cadastro'}
                                <ArrowRight className="w-4 h-4" />
                            </button>

                            {isLogin && (
                                <div className="pt-4 border-t border-slate-100 mt-6">
                                    <p className="text-sm text-slate-500 mb-3">Ainda não tem uma conta?</p>
                                    <button 
                                        type="button"
                                        onClick={toggleMode}
                                        className="text-sm font-bold text-primary hover:text-primary-dark flex items-center gap-1 transition-colors"
                                    >
                                        Realizar Cadastro agora
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </form>

                        {!isLogin && (
                            <p className="mt-8 text-sm text-slate-600">
                                Já possui uma conta?{' '}
                                <button 
                                    onClick={toggleMode}
                                    className="text-primary font-bold hover:underline"
                                >
                                    Entrar
                                </button>
                            </p>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-12 text-[12px] text-slate-500 font-medium">
                <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Security</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Support</a>
            </div>
        </div>
    );
};
