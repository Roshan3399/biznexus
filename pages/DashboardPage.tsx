import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { storageService } from '../services/storageService';
import GlassCard from '../components/GlassCard';
import Chatbot from '../components/Chatbot';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { Payload, NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import type { SavedDraft, IdeaHistoryEntry, PitchHistoryEntry } from '../types';

const PITCH_COLORS = ['#0ea5e9', '#3b82f6', '#475569'];

const navItems = [
    { to: "/dashboard", icon: "fa-tachometer-alt", label: "Dashboard" },
    { to: "/features", icon: "fa-lightbulb", label: "Resources" },
    { to: "/vc-simulation", icon: "fa-microphone", label: "VC Sim" },
    { to: "/terms", icon: "fa-book", label: "Glossary" },
];

type AnimatedCardProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
};

const AnimatedCard = ({ children, className = '', delay = 0 }: AnimatedCardProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), delay);
        return () => clearTimeout(timer);
    }, [delay]);

    return (
        <div className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <GlassCard className={className}>
                {children}
            </GlassCard>
        </div>
    );
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Payload<ValueType, NameType>[];
  label?: string | number;
}

const CustomPieTooltip = ({ active, payload }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
        const total = (payload[0].payload.payload.data || []).reduce((sum: number, entry: any) => sum + entry.value, 0);
        const percent = total > 0 ? ((payload[0].value as number / total) * 100).toFixed(0) : 0;
        return (
            <div className="p-2 bg-dark-800/80 backdrop-blur-sm border border-white/10 rounded-lg text-sm shadow-lg">
                <p className="label text-gray-300">{`${payload[0].name}: ${payload[0].value} (${percent}%)`}</p>
            </div>
        );
    }
    return null;
};

const CustomBarTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
        return (
             <div className="p-2 bg-dark-800/80 backdrop-blur-sm border border-white/10 rounded-lg text-sm shadow-lg">
                <p className="label text-gray-300">{`${label}: ${payload[0].value} ideas`}</p>
            </div>
        );
    }
    return null;
};


const DashboardPage = () => {
    const { user } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => storageService.getItem('sidebarOpen') !== 'false');
    const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>([]);
    const [pitchData, setPitchData] = useState<{name: string, value: number}[]>([]);
    const [ideaData, setIdeaData] = useState<{name: string, ideas: number}[]>([]);
    
    useEffect(() => {
        storageService.setItem('sidebarOpen', String(isSidebarOpen));
    }, [isSidebarOpen]);

    useEffect(() => {
        if (!user) return; // Don't load data if user is not logged in

        const drafts = storageService.getDrafts();
        setSavedDrafts(drafts);
        
        const pitchHistory: PitchHistoryEntry[] = storageService.getPitchHistory();
        const pitchCounts = pitchHistory.reduce((acc, entry) => {
            acc[entry.outcome] = (acc[entry.outcome] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        const formattedPitchData = [
            { name: 'Funded', value: pitchCounts['Funded'] || 0 },
            { name: 'Second Round', value: pitchCounts['Second Round'] || 0 },
            { name: 'Rejected', value: pitchCounts['Rejected'] || 0 },
        ];
        setPitchData(formattedPitchData);

        const ideaHistory: IdeaHistoryEntry[] = storageService.getIdeaHistory();
        const ideaCounts = ideaHistory.reduce((acc, entry) => {
            acc[entry.stage] = (acc[entry.stage] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        const formattedIdeaData = [
          { name: 'Analyzed', ideas: ideaCounts['Analyzed'] || 0 },
          { name: 'Pitched', ideas: pitchHistory.length },
        ];
        setIdeaData(formattedIdeaData);

    }, [user]); // Rerun this effect when the user changes

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center p-4 rounded-lg transition-colors duration-200 ${isActive ? 'bg-blue-500/20 text-blue-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`;
    
    return (
        <div className="flex w-full flex-grow bg-dark-800 pt-20">
            <aside className={`flex-shrink-0 bg-dark-900/50 flex flex-col border-r border-white/10 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
                <div className="flex-grow p-2 space-y-2">
                    {navItems.map(item => (
                        <NavLink to={item.to} key={item.label} className={getNavLinkClass} title={item.label}>
                            <i className={`fas ${item.icon} w-12 text-xl text-center flex-shrink-0`}></i>
                            <span className={`font-semibold whitespace-nowrap overflow-hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
                <div className="flex-shrink-0 border-t border-white/10 p-2 space-y-2">
                    <NavLink to="/login" className="w-full flex items-center p-4 rounded-lg transition-colors duration-200 text-gray-400 hover:bg-red-500/10 hover:text-red-400" title="Logout">
                        <i className="fas fa-sign-out-alt w-12 text-xl text-center flex-shrink-0"></i>
                        <span className={`font-semibold whitespace-nowrap overflow-hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>Logout</span>
                    </NavLink>
                    <button onClick={toggleSidebar} className="w-full flex items-center p-4 rounded-lg transition-colors duration-200 text-gray-400 hover:bg-white/5 hover:text-white" title={isSidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}>
                        <i className={`fas ${isSidebarOpen ? 'fa-chevron-left' : 'fa-chevron-right'} w-12 text-xl text-center flex-shrink-0 transition-transform duration-300`}></i>
                    </button>
                </div>
            </aside>

            <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name.split(' ')[0]}!</h1>
                        <p className="text-gray-400">Let's build the future of your business, one idea at a time.</p>
                    </div>
                    <div className="relative">
                         <input type="text" placeholder="Search features..." className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-64 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none" />
                         <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    <div className="lg:col-span-4 xl:col-span-3 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AnimatedCard delay={100} className="p-6 h-80 flex flex-col">
                                <h2 className="text-xl font-semibold text-blue-400 mb-4 flex-shrink-0">Pitch Success Rate</h2>
                                <div className="flex-grow">
                                {pitchData.some(d => d.value > 0) ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={pitchData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} fill="#8884d8" dataKey="value" paddingAngle={5}>
                                                {pitchData.map((entry, index) => <Cell key={`cell-${index}`} fill={PITCH_COLORS[index % PITCH_COLORS.length]} />)}
                                            </Pie>
                                            <Tooltip content={<CustomPieTooltip />} />
                                            <Legend iconType="circle" />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 text-sm">Complete a VC simulation to see your stats.</div>
                                )}
                                </div>
                            </AnimatedCard>
                             <AnimatedCard delay={200} className="p-6 h-80 flex flex-col">
                                <h2 className="text-xl font-semibold text-blue-400 mb-4 flex-shrink-0">Idea Stage Funnel</h2>
                                <div className="flex-grow">
                                {ideaData.some(d => d.ideas > 0) ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={ideaData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                            <YAxis stroke="#94a3b8" fontSize={12}/>
                                            <Tooltip content={<CustomBarTooltip />} cursor={{fill: 'rgba(14, 165, 233, 0.1)'}}/>
                                            <Bar dataKey="ideas" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 text-sm">Analyze an idea or complete a pitch to see your funnel.</div>
                                )}
                                </div>
                            </AnimatedCard>
                        </div>
                        <AnimatedCard delay={300} className="p-6">
                            <h2 className="text-xl font-semibold text-blue-400 mb-4">Saved Drafts</h2>
                            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                {savedDrafts.length > 0 ? (
                                    savedDrafts.map(draft => (
                                        <NavLink 
                                            to={`/draft/${draft.id}`} 
                                            key={draft.id} 
                                            className="block bg-white/5 p-3 rounded-lg hover:bg-white/10 transition-colors"
                                        >
                                            <div className="flex justify-between items-center text-sm">
                                                <p className="font-semibold text-gray-200 truncate pr-4">{draft.title}</p>
                                                <span className="text-gray-500 text-xs flex-shrink-0">{new Date(draft.timestamp).toLocaleDateString()}</span>
                                            </div>
                                        </NavLink>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-400 text-sm py-4">No drafts saved yet. Analyze an idea to save it!</p>
                                )}
                            </div>
                        </AnimatedCard>
                    </div>

                    <div className="lg:col-span-4 xl:col-span-2 space-y-6">
                        <AnimatedCard delay={400} className="p-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/10">
                             <h2 className="text-xl font-semibold text-cyan-300 mb-4">AI Next Step</h2>
                             <div className="flex items-start gap-4">
                                <i className="fas fa-magic text-3xl text-cyan-300 mt-1"></i>
                                <div>
                                    <p className="text-gray-200">Your "Eco-Pack" idea has a SWOT analysis. The next logical step is to build a strategic roadmap.</p>
                                     <NavLink to="/features" className="inline-block mt-4 bg-cyan-500 text-dark-900 font-bold py-2 px-4 rounded-lg text-sm hover:bg-cyan-400 transition-colors">
                                        Create Roadmap
                                     </NavLink>
                                </div>
                             </div>
                        </AnimatedCard>
                        <AnimatedCard delay={500} className="p-6">
                            <h2 className="text-xl font-semibold text-blue-400 mb-4">Start a New Mission</h2>
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <NavLink to="/features" className="group p-4 bg-white/5 rounded-lg hover:bg-blue-500/10 transition-colors text-center">
                                    <i className="fas fa-lightbulb text-4xl text-cyan-400 group-hover:scale-110 transition-transform"></i>
                                    <h3 className="font-semibold mt-3">Generate Idea</h3>
                                </NavLink>
                                 <NavLink to="/features" className="group p-4 bg-white/5 rounded-lg hover:bg-blue-500/10 transition-colors text-center">
                                    <i className="fas fa-file-alt text-4xl text-cyan-400 group-hover:scale-110 transition-transform"></i>
                                    <h3 className="font-semibold mt-3">Analyze Idea</h3>
                                </NavLink>
                                 <NavLink to="/vc-simulation" className="group p-4 bg-white/5 rounded-lg hover:bg-blue-500/10 transition-colors text-center">
                                    <i className="fas fa-microphone text-4xl text-cyan-400 group-hover:scale-110 transition-transform"></i>
                                    <h3 className="font-semibold mt-3">Practice Pitch</h3>
                                </NavLink>
                             </div>
                        </AnimatedCard>
                    </div>
                </div>
                <Chatbot />
            </main>
        </div>
  );
};

export default DashboardPage;