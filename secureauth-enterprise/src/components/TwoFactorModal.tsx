import React, { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OTPCode } from '../domain/ValueObjects';
import { AuthService } from '../application/AuthService';

interface TwoFactorModalProps {
    isOpen: boolean;
    email: string;
    onLoading: (isLoading: boolean) => void;
    onError: (msg: string) => void;
}

export const TwoFactorModal: React.FC<TwoFactorModalProps> = ({ isOpen, email, onLoading, onError }) => {
    const [code, setCode] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const otpVO = new OTPCode(code);
            onLoading(true);
            await AuthService.verify2FA(otpVO);
        } catch (err: any) {
            onError(err.message);
        } finally {
            onLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />
                    
                    <motion.div 
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="relative bg-white border border-slate-200 rounded-[32px] p-8 w-full max-w-[400px] shadow-2xl"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                                <ShieldCheck className="w-8 h-8 text-primary" />
                            </div>
                            
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Security Verification</h2>
                            <p className="text-slate-500 text-sm mb-8">
                                We've sent a 6-digit code to <br/>
                                <span className="text-slate-900 font-semibold">{email}</span>
                            </p>

                            <form onSubmit={handleSubmit} className="w-full space-y-6">
                                <input 
                                    type="text"
                                    maxLength={6}
                                    className="form-input text-center text-2xl tracking-[0.5em] font-mono font-bold"
                                    placeholder="000000"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                                    autoFocus
                                    required
                                />

                                <button type="submit" className="btn-submit">
                                    Verify Identity
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>

                            <button className="mt-6 text-sm text-slate-400 hover:text-primary transition-colors font-medium">
                                Didn't receive the code? <span className="font-bold">Resend</span>
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
