import React, { useState } from 'react';
import type { AiGeneratedContent, RoadmapStep, ToolRecommendation } from '../types';
import GlassCard from './GlassCard';
import Modal from './Modal';

interface AnalysisResultsProps {
    results: AiGeneratedContent;
    onGenerateDocs?: () => void;
    isGeneratingDocs?: boolean;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results, onGenerateDocs, isGeneratingDocs = false }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState<React.ReactNode>(null);

    const openModal = (title: string, content: React.ReactNode) => {
        setModalTitle(title);
        setModalContent(content);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const analysisSections = [
        { title: 'SWOT Analysis', icon: 'fa-balance-scale', data: results.swot, renderer: renderSwot },
        { title: 'Business Mind Map', icon: 'fa-project-diagram', data: results.mindMap, renderer: renderMindMap },
        { title: 'Personalized Roadmap', icon: 'fa-road', data: results.roadmap, renderer: renderRoadmap },
        { title: 'Improvement Suggestions', icon: 'fa-lightbulb', data: results.suggestions, renderer: renderList },
        { title: 'Key Industry Insights', icon: 'fa-chart-pie', data: results.insights, renderer: renderList },
        { title: 'Marketing Plan', icon: 'fa-bullhorn', data: results.marketing, renderer: renderList },
        { title: 'Recommended Tools', icon: 'fa-tools', data: results.tools, renderer: renderTools },
        { title: 'Investment Strategy', icon: 'fa-piggy-bank', data: results.investment, renderer: renderText },
        { title: 'Building Customer Trust', icon: 'fa-handshake', data: results.trust, renderer: renderList },
        { title: 'Presentation Skills', icon: 'fa-microphone', data: results.presentation, renderer: renderList },
    ];
    
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {analysisSections.map(section => section.data && (
                    <GlassCard 
                        key={section.title}
                        className="p-6 cursor-pointer group"
                        onClick={() => openModal(section.title, section.renderer(section.data as never))}
                    >
                        <div className="flex items-center gap-4">
                            <i className={`fas ${section.icon} text-3xl text-cyan-400 group-hover:scale-110 transition-transform`}></i>
                            <div>
                                <h3 className="text-xl font-bold text-white">{section.title}</h3>
                                <p className="text-sm text-gray-400">Click to view details</p>
                            </div>
                        </div>
                    </GlassCard>
                ))}
                 {onGenerateDocs && (
                    <GlassCard
                        className="p-6 cursor-pointer group"
                        onClick={!isGeneratingDocs ? onGenerateDocs : undefined}
                    >
                        <div className="flex items-center gap-4">
                            {isGeneratingDocs ? (
                                <svg className="animate-spin h-8 w-8 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <i className="fas fa-file-contract text-3xl text-cyan-400 group-hover:scale-110 transition-transform"></i>
                            )}
                            <div>
                                <h3 className="text-xl font-bold text-white">Generate Legal Docs</h3>
                                <p className="text-sm text-gray-400">{isGeneratingDocs ? 'Generating...' : 'Draft MOA & AOA'}</p>
                            </div>
                        </div>
                    </GlassCard>
                 )}
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={modalTitle}>
                {modalContent}
            </Modal>
        </>
    );
};

const renderList = (data: string[]) => (
    <ul className="list-disc pl-5 space-y-2">
        {(data || []).map((item, index) => <li key={index}>{item}</li>)}
    </ul>
);

const renderText = (data: string) => <p>{data}</p>;

const renderMindMap = (data: string) => <pre className="whitespace-pre-wrap text-sm font-sans bg-white/5 p-4 rounded-lg">{data}</pre>;

const renderSwot = (data: AiGeneratedContent['swot']) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard className="p-4 bg-green-500/10 border-green-500/30">
            <h4 className="font-semibold text-green-400">Strengths</h4>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-300 space-y-1">{(data.strengths || []).map(s => <li key={s}>{s}</li>)}</ul>
        </GlassCard>
        <GlassCard className="p-4 bg-red-500/10 border-red-500/30">
            <h4 className="font-semibold text-red-400">Weaknesses</h4>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-300 space-y-1">{(data.weaknesses || []).map(w => <li key={w}>{w}</li>)}</ul>
        </GlassCard>
        <GlassCard className="p-4 bg-blue-500/10 border-blue-500/30">
            <h4 className="font-semibold text-blue-400">Opportunities</h4>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-300 space-y-1">{(data.opportunities || []).map(o => <li key={o}>{o}</li>)}</ul>
        </GlassCard>
        <GlassCard className="p-4 bg-amber-500/10 border-amber-500/30">
            <h4 className="font-semibold text-amber-400">Threats</h4>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-300 space-y-1">{(data.threats || []).map(t => <li key={t}>{t}</li>)}</ul>
        </GlassCard>
    </div>
);

const renderRoadmap = (data: RoadmapStep[]) => (
    <div className="relative pl-8">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-500/30"></div>
        {(data || []).map((step, index) => (
            <div key={step.step} className="mb-8 relative">
                <div className="absolute -left-5 top-1.5 w-4 h-4 rounded-full bg-blue-500 border-2 border-dark-800"></div>
                <p className="text-sm text-blue-300 font-semibold">{step.duration}</p>
                <h4 className="font-semibold text-white mt-1">{step.title}</h4>
                <p className="mt-1 text-sm text-gray-400">{step.description}</p>
            </div>
        ))}
    </div>
);

const renderTools = (data: ToolRecommendation[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(data || []).map((tool) => (
            <div key={tool.name} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-purple-400">{tool.name}</h4>
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">{tool.category}</span>
                </div>
                <p className="mt-2 text-sm">{tool.description}</p>
            </div>
        ))}
    </div>
);

export default AnalysisResults;