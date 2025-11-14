import React, { useState, useMemo, useEffect } from 'react';
import type { AiGeneratedContent, SavedDraft, IdeaHistoryEntry } from '../types';
import { generateBusinessAnalysis, generateLegalDocs } from '../services/geminiService';
import { storageService } from '../services/storageService';
import GlassCard from '../components/GlassCard';
import AnalysisResults from '../components/AnalysisResults';
import Modal from '../components/Modal';
import { FOUNDER_QUOTES, AI_TIPS, TRENDING_TOPICS, STARTUP_STAT } from '../constants';

const formFields = [
    { name: 'idea', label: 'What is your business idea or the problem you want to solve?' },
    { name: 'description', label: 'Briefly describe it (optional)' },
    { name: 'experience', label: 'What is your entrepreneurial experience level?', type: 'select', options: ['Beginner', 'Intermediate', 'Experienced'] },
    { name: 'skills', label: 'What key skills do you possess?' },
    { name: 'location', label: 'Planned location (if physical)' },
    { name: 'audience', label: 'Who is your target audience?' },
    { name: 'revenue', label: 'What are your revenue expectations?' },
    { name: 'teamSize', label: 'What is your current team size?', type: 'select', options: ['Just me', '2-5 people', '5+ people'] },
    { name: 'marketFamiliarity', label: 'How familiar are you with this market?', type: 'select', options: ['Not familiar', 'Somewhat familiar', 'Very familiar'] },
    { name: 'productType', label: 'Is it a product or a service?', type: 'select', options: ['Product', 'Service', 'Both'] },
];

const loadingMessages = [
    "Contacting AI experts...",
    "Analyzing market data...",
    "Cross-referencing industry trends...",
    "Drafting your strategic roadmap...",
    "Finalizing recommendations..."
];

const FeaturesPage = () => {
    const [formData, setFormData] = useState<any>({ idea: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
    const [results, setResults] = useState<AiGeneratedContent | null>(null);
    const [error, setError] = useState<string | null>(null);

    const [legalDocs, setLegalDocs] = useState<string | null>(null);
    const [isGeneratingDocs, setIsGeneratingDocs] = useState(false);
    const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);

    const randomQuote = useMemo(() => FOUNDER_QUOTES[Math.floor(Math.random() * FOUNDER_QUOTES.length)], []);
    const randomTip = useMemo(() => AI_TIPS[Math.floor(Math.random() * AI_TIPS.length)], []);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isLoading) {
            let i = 0;
            interval = setInterval(() => {
                i = (i + 1) % loadingMessages.length;
                setLoadingMessage(loadingMessages[i]);
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [isLoading]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setLoadingMessage(loadingMessages[0]);
        setResults(null);
        setError(null);
        setLegalDocs(null); 
        try {
            const analysis = await generateBusinessAnalysis(formData);
            setResults(analysis);
            
            const newEntry: IdeaHistoryEntry = { stage: 'Analyzed', timestamp: new Date().toISOString() };
            storageService.addIdeaHistory(newEntry);

        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveDraft = () => {
        if (!results || !formData.idea) return;

        const newDraft: SavedDraft = {
            id: Date.now(),
            title: formData.idea,
            timestamp: new Date().toISOString(),
            content: results,
        };
        storageService.addDraft(newDraft);
        alert('Draft saved successfully!');
    };
    
    const handleGenerateDocs = async () => {
        if (!formData.idea) return;
        setIsGeneratingDocs(true);
        try {
            const docs = await generateLegalDocs(formData);
            setLegalDocs(docs);
            setIsDocsModalOpen(true);
        } catch (error) {
            console.error("Failed to generate legal docs", error);
            alert("There was an error generating the legal documents. Please try again.");
        } finally {
            setIsGeneratingDocs(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-white mb-2">AI Business Canvas</h1>
                <p className="text-gray-300">Answer a few questions and let our AI build your strategic foundation.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="lg:col-span-2">
                    <GlassCard className="p-8">
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {formFields.map(field => (
                                <div key={field.name} className={field.name === 'idea' || field.name === 'description' ? 'md:col-span-2' : ''}>
                                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                                    {field.type === 'select' ? (
                                        <select name={field.name} id={field.name} onChange={handleInputChange} defaultValue="" required className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 select-dark">
                                            <option value="" disabled>Select...</option>
                                            {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    ) : (
                                        <input type="text" name={field.name} id={field.name} onChange={handleInputChange} required={field.name === 'idea'} className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    )}
                                </div>
                            ))}
                            <div className="md:col-span-2 text-center mt-4">
                                <button type="submit" disabled={isLoading} className="btn-primary text-white font-bold py-3 px-8 rounded-full text-lg transition-all disabled:bg-gray-500 disabled:shadow-none disabled:cursor-not-allowed">
                                    {isLoading ? 'Generating...' : 'Generate Analysis'}
                                </button>
                            </div>
                        </form>
                    </GlassCard>
                </div>

                {/* Inspiration Hub Sidebar */}
                <aside className="space-y-6">
                    <GlassCard className="p-5">
                        <h3 className="font-bold text-lg text-cyan-400 mb-3 flex items-center"><i className="fas fa-chart-line mr-2"></i> Market Pulse</h3>
                        <p className="text-sm font-semibold text-gray-200">Trending Topics:</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {TRENDING_TOPICS.map(topic => <span key={topic} className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded-full">{topic}</span>)}
                        </div>
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <p className="text-sm font-semibold text-gray-200">Startup Stat of the Day:</p>
                            <p className="text-gray-300 text-sm mt-1"><strong className="text-cyan-300 text-lg">{STARTUP_STAT.value}</strong> {STARTUP_STAT.label} {STARTUP_STAT.description}</p>
                        </div>
                    </GlassCard>
                     <GlassCard className="p-5">
                         <h3 className="font-bold text-lg text-blue-400 mb-3 flex items-center"><i className="fas fa-quote-left mr-2"></i> Founder's Wisdom</h3>
                         <blockquote className="text-gray-300 italic">"{randomQuote.quote}"</blockquote>
                         <cite className="block text-right mt-2 text-sm text-blue-300">- {randomQuote.author}</cite>
                    </GlassCard>
                     <GlassCard className="p-5">
                         <h3 className="font-bold text-lg text-purple-400 mb-3 flex items-center"><i className="fas fa-magic mr-2"></i> AI Pro-Tip</h3>
                         <p className="text-gray-300 text-sm">{randomTip}</p>
                    </GlassCard>
                </aside>
            </div>

            {isLoading && (
                <div className="text-center mt-8 text-lg flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{loadingMessage}</span>
                </div>
            )}
            
            {error && <div className="text-center mt-8 text-red-400">Error: {error}</div>}

            {results && (
                <div className="mt-12">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white">Your AI-Generated Business Analysis</h2>
                        <button onClick={handleSaveDraft} className="mt-4 btn-outline text-white font-bold py-2 px-6 rounded-full text-md transition-all">
                            <i className="fas fa-save mr-2"></i>
                            Save Draft
                        </button>
                    </div>
                    <AnalysisResults results={results} onGenerateDocs={handleGenerateDocs} isGeneratingDocs={isGeneratingDocs} />
                </div>
            )}

            <Modal isOpen={isDocsModalOpen} onClose={() => setIsDocsModalOpen(false)} title="Draft Legal Documents (MOA & AOA)">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans">{legalDocs}</pre>
            </Modal>
        </div>
    );
};

export default FeaturesPage;