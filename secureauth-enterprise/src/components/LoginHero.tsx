import React from 'react';
import { TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export const LoginHero: React.FC = () => {
    return (
        <div className="hero-side">
            <div className="relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl font-bold tracking-tight mb-12">Bold Solution</h1>
                    
                    <div className="max-w-md space-y-6">
                        <h2 className="text-2xl font-semibold">
                            Excelência em <br/>
                            <span className="text-emerald-400">Prospecção Tática.</span>
                        </h2>
                        
                        <p className="text-blue-100/80 leading-relaxed text-lg">
                            Inteligência de leads projetada com precisão para o atelier moderno de alta velocidade. 
                            Transforme o ruído do mercado em sinais de conversão.
                        </p>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="mt-16 success-card text-left"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100/60">Taxa de Sucesso</p>
                            <p className="text-2xl font-bold">+24.8%</p>
                        </div>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '70%' }}
                            transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-emerald-500"
                        />
                    </div>
                </motion.div>
            </div>

            <div className="relative z-10 text-[11px] text-blue-100/40 uppercase tracking-widest font-medium">
                © 2024 Bold Solution. Tactical Prospecting Excellence.
            </div>
        </div>
    );
};
