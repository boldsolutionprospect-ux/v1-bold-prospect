import React from 'react';
import { 
    Search, 
    Bell, 
    History, 
    TrendingUp, 
    Users, 
    CheckCircle, 
    Plus, 
    ChevronRight,
    LayoutDashboard,
    Target,
    List,
    LogOut
} from 'lucide-react';
import { motion } from 'motion/react';
import { AuthService } from '../application/AuthService';
import { User } from '../domain/Entities';

interface DashboardProps {
    user?: User | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
    const handleLogout = () => {
        AuthService.logout();
    };

    const userName = user?.name || 'Bold User';
    const userFirstName = userName.split(' ')[0];

    return (
        <div className="min-h-screen bg-[#fcfcfc] text-slate-900 font-sans">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">B</span>
                        </div>
                        <div className="leading-none">
                            <p className="font-bold text-primary text-lg tracking-tight">Bold Solution</p>
                            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">B2B Prospecting</p>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-xl">
                        <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-sm font-bold text-primary flex items-center gap-2">
                            <LayoutDashboard className="w-4 h-4" />
                            Dashboard
                        </button>
                        <button className="px-4 py-2 text-slate-500 hover:text-slate-900 text-sm font-bold flex items-center gap-2 transition-colors">
                            <Target className="w-4 h-4" />
                            Prospecting
                        </button>
                        <button className="px-4 py-2 text-slate-500 hover:text-slate-900 text-sm font-bold flex items-center gap-2 transition-colors">
                            <List className="w-4 h-4" />
                            My Lists
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative hidden lg:block">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search across all entities..." 
                            className="bg-slate-100 border-none rounded-full py-2.5 pl-12 pr-6 w-80 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-4 border-l border-slate-100 pl-6">
                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                            <History className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={handleLogout}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                            title="Sair"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>

                    <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                        Upgrade
                    </button>

                    <div className="flex items-center gap-3 border-l border-slate-100 pl-6">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-slate-900">{userName}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Premium</p>
                        </div>
                        <img 
                            src={`https://ui-avatars.com/api/?name=${userName}&background=random`} 
                            alt="User" 
                            className="w-10 h-10 rounded-full border-2 border-slate-100"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-[1600px] mx-auto p-8">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">Visão Geral</h1>
                        <p className="text-slate-500 text-lg">
                            Bem-vindo de volta, {userFirstName}. Sua arquitetura de prospecção está gerando resultados acima da média esta semana.
                        </p>
                    </div>
                    <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
                        <Plus className="w-5 h-5" />
                        Gerar consulta
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar Stats */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary">
                                    <Users className="w-6 h-6" />
                                </div>
                                <span className="text-emerald-500 font-bold text-sm">+12%</span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Prospects</p>
                            <p className="text-4xl font-bold text-slate-900 tracking-tight">12,842</p>
                        </div>

                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <span className="text-emerald-500 font-bold text-sm">+4.2%</span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Success Rate</p>
                            <p className="text-4xl font-bold text-slate-900 tracking-tight">84.5%</p>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100">
                            <div className="flex items-center gap-2 mb-8">
                                <TrendingUp className="w-4 h-4 text-primary" />
                                <p className="text-sm font-bold text-slate-900">Mais Procurados</p>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: 'Startups SaaS', count: '1.2k queries' },
                                    { name: 'E-commerce Moda', count: '940 queries' },
                                    { name: 'Escritórios Advocacia', count: '812 queries' },
                                    { name: 'Agências de Marketing', count: '654 queries' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                                        <p className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">{item.name}</p>
                                        <span className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-slate-400 border border-slate-100">
                                            {item.count}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Feed */}
                    <div className="lg:col-span-9 space-y-12">
                        {/* Histórico de Consultas */}
                        <section>
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Histórico de Consultas</h3>
                                <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                                    Ver tudo
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="relative h-64 rounded-[32px] overflow-hidden group cursor-pointer shadow-lg">
                                    <img 
                                        src="https://picsum.photos/seed/dentist/800/600" 
                                        alt="Odonto" 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                    <div className="absolute bottom-8 left-8 text-white">
                                        <h4 className="text-2xl font-bold mb-1">Clínicas odontológicas</h4>
                                        <p className="text-sm text-white/70">24 novos resultados hoje</p>
                                    </div>
                                </div>
                                <div className="relative h-64 rounded-[32px] overflow-hidden group cursor-pointer shadow-lg">
                                    <img 
                                        src="https://picsum.photos/seed/bakery/800/600" 
                                        alt="Bakery" 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                    <div className="absolute bottom-8 left-8 text-white">
                                        <h4 className="text-2xl font-bold mb-1">Confeitaria</h4>
                                        <p className="text-sm text-white/70">Atualizado há 2 horas</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Leads Mais Relevantes */}
                        <section>
                            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-8">Leads Mais Relevantes</h3>
                            <div className="space-y-4">
                                {[
                                    { 
                                        name: 'TechFlow Solutions', 
                                        category: 'Software', 
                                        location: 'São Paulo, BR', 
                                        score: '98/100',
                                        img: 'https://picsum.photos/seed/tech/100/100'
                                    },
                                    { 
                                        name: 'Nexus Creative Lab', 
                                        category: 'Marketing', 
                                        location: 'Lisboa, PT', 
                                        score: '92/100',
                                        img: 'https://picsum.photos/seed/creative/100/100'
                                    },
                                    { 
                                        name: 'Global Logistics Inc.', 
                                        category: 'Transportes', 
                                        location: 'Curitiba, BR', 
                                        score: '89/100',
                                        img: 'https://picsum.photos/seed/logistics/100/100'
                                    }
                                ].map((lead, i) => (
                                    <div key={i} className="bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 p-6 rounded-[24px] border border-slate-100 flex items-center justify-between transition-all duration-300 group cursor-pointer">
                                        <div className="flex items-center gap-6">
                                            <img 
                                                src={lead.img} 
                                                alt={lead.name} 
                                                className="w-14 h-14 rounded-2xl object-cover border border-slate-100"
                                                referrerPolicy="no-referrer"
                                            />
                                            <div>
                                                <h5 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{lead.name}</h5>
                                                <div className="flex items-center gap-4 mt-1">
                                                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                                                        {lead.category}
                                                    </span>
                                                    <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                                                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                                                        {lead.location}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-emerald-600 font-bold text-lg">{lead.score}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quality Score</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            {/* FAB */}
            <button className="fixed bottom-12 right-12 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all z-50">
                <Plus className="w-8 h-8" />
            </button>
        </div>
    );
};
