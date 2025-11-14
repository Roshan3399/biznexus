import React, { useState, useEffect, useRef } from 'react';
import GlassCard from '../components/GlassCard';
import { DUMMY_VC_JUDGES } from '../constants';
import { getVcJudgeResponse } from '../services/geminiService';
import { storageService } from '../services/storageService';
import type { ChatMessage, VcJudge, PitchAnalysis, PitchOutcome, PitchHistoryEntry } from '../types';

const initialMessage = (judge: VcJudge): ChatMessage => ({
    sender: 'bot',
    text: "Welcome to the Virtual Boardroom. I'm " + judge.name.split(' ')[0] + ". We've reviewed your initial submission. Please begin by giving us your one-minute elevator pitch.",
    judge: judge, 
});

const VCSimulationPage = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [activeSpeaker, setActiveSpeaker] = useState<string | null>(null);
    const [pitchAnalysis, setPitchAnalysis] = useState<PitchAnalysis>({ clarity: 0, marketFit: 0, scalability: 0, confidence: 0 });
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        setMessages([initialMessage(DUMMY_VC_JUDGES[0])]);
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isThinking]);

    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event: any) => {
                const transcript = Array.from(event.results)
                    .map((result: any) => result[0])
                    .map((result) => result.transcript)
                    .join('');
                setInput(transcript);
            };

             recognitionRef.current.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                if (isListening) {
                   recognitionRef.current.start();
                }
            };
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) return;

        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || isThinking) return;
        
        const userMessage: ChatMessage = { sender: 'user', text: input };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setInput('');
        setIsThinking(true);
        setActiveSpeaker(null);
        
        if (isListening) {
            toggleListening();
        }
        
        let currentMessages = updatedMessages;
        let finalAnalysis: PitchAnalysis = pitchAnalysis;

        for (const judge of DUMMY_VC_JUDGES) {
            setActiveSpeaker(judge.id);
            try {
                const response = await getVcJudgeResponse(currentMessages, judge);
                const botMessage: ChatMessage = { sender: 'bot', text: response.text, judge: judge };
                
                currentMessages = [...currentMessages, botMessage];
                setMessages(currentMessages);
                setPitchAnalysis(response.analysis);
                finalAnalysis = response.analysis;
            } catch (error) {
                console.error("Error during judge's turn", error);
                const errorMessage: ChatMessage = { sender: 'bot', text: "An error occurred. Let's move on.", judge };
                currentMessages = [...currentMessages, errorMessage];
                setMessages(currentMessages);
            }
        }

        const averageScore = (finalAnalysis.clarity + finalAnalysis.marketFit + finalAnalysis.scalability + finalAnalysis.confidence) / 4;
        let outcome: PitchOutcome;
        let outcomeMessageText: string;

        if (averageScore >= 80) {
            outcome = "Funded";
            outcomeMessageText = "Exceptional pitch. We're impressed with the vision and viability. We'd like to move forward with funding.";
        } else if (averageScore >= 60) {
            outcome = "Second Round";
            outcomeMessageText = "A promising concept. There are a few areas we'd like to explore further. We'd like to invite you for a second round of discussions.";
        } else {
            outcome = "Rejected";
            outcomeMessageText = "Thank you for your time. While the idea has potential, it's not the right fit for our portfolio at this moment. We wish you the best of luck.";
        }

        const summaryMessage: ChatMessage = {
            sender: 'bot',
            text: `After deliberation, here is our decision: ${outcomeMessageText}`,
            judge: { id: 'board', name: 'The Board', title: 'Final Decision', avatar: 'https://i.pravatar.cc/150?u=board', personality: ''}
        };

        setMessages(prev => [...prev, summaryMessage]);

        const newEntry: PitchHistoryEntry = { outcome, timestamp: new Date().toISOString() };
        storageService.addPitchHistory(newEntry);
        
        setIsThinking(false);
        setActiveSpeaker(null);
    };

    const PitchAnalysisMetric = ({ label, value, color }: {label: string, value: number, color: string}) => (
        <div>
            <div className="flex justify-between items-center mb-1 text-sm">
                <span className="text-gray-300">{label}</span>
                <span className="font-bold text-white">{value}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full transition-all duration-500`} style={{width: `${value}%`}}></div>
            </div>
        </div>
    );

    return (
        <div className="flex-grow flex flex-col w-full pt-20 pb-6">
            <div className="text-center px-6 mb-6">
                <h1 className="text-4xl font-bold text-white mb-2">Virtual Boardroom</h1>
                <p className="text-gray-300">Pitch your idea to our AI investors and get ready for the real world.</p>
            </div>
            
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-4 gap-6 px-6 lg:px-12 min-h-0">
                {/* Left Panel: Live Analysis */}
                <GlassCard className="lg:col-span-1 p-6 flex-col hidden lg:flex">
                    <h2 className="text-2xl font-bold text-cyan-400 mb-6">Live Pitch Analysis</h2>
                    <div className="space-y-6">
                       <PitchAnalysisMetric label="Clarity" value={pitchAnalysis.clarity} color="bg-blue-500" />
                       <PitchAnalysisMetric label="Market Fit" value={pitchAnalysis.marketFit} color="bg-cyan-500" />
                       <PitchAnalysisMetric label="Scalability" value={pitchAnalysis.scalability} color="bg-purple-500" />
                       <PitchAnalysisMetric label="Confidence" value={pitchAnalysis.confidence} color="bg-green-500" />
                    </div>
                </GlassCard>

                {/* Center Panel: Chat */}
                <div className="lg:col-span-2 flex flex-col min-h-0 h-[70vh] lg:h-auto">
                    <GlassCard className="flex-grow flex flex-col min-h-0">
                        <div className="flex-grow p-4 overflow-y-auto space-y-4">
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] text-sm p-3 rounded-xl ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white/10 text-gray-200 rounded-bl-none'}`}>
                                        {msg.sender === 'bot' && msg.judge && <p className="font-bold text-cyan-400 text-xs mb-1">{msg.judge.name}</p>}
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isThinking && (
                                <div className="flex items-end gap-2 justify-start">
                                    <div className="bg-white/10 text-gray-200 rounded-bl-none p-3 rounded-xl flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0s'}}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>
                        <div className="p-4 border-t border-white/10 flex-shrink-0">
                            <div className="flex space-x-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type or speak your response..."
                                    className="flex-grow bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    disabled={isThinking}
                                />
                                {recognitionRef.current && (
                                     <button onClick={toggleListening} disabled={isThinking} className={`w-12 text-white px-2 py-2 rounded-lg font-semibold text-lg ${isListening ? 'bg-red-500 animate-pulse hover:bg-red-600' : 'bg-purple-500 hover:bg-purple-600'} transition-colors`}>
                                        <i className={`fas ${isListening ? 'fa-stop' : 'fa-microphone'}`}></i>
                                    </button>
                                )}
                                <button onClick={handleSend} disabled={isThinking || !input.trim()} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold text-sm disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors">
                                    Send
                                </button>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Right Panel: The Board */}
                <GlassCard className="lg:col-span-1 p-6 flex-col hidden lg:flex">
                     <h2 className="text-2xl font-bold text-cyan-400 mb-6">The Board</h2>
                     <div className="space-y-4">
                        {DUMMY_VC_JUDGES.map(judge => (
                            <GlassCard key={judge.id} className={`p-4 transition-all duration-300 ${activeSpeaker === judge.id ? 'border-cyan-400 shadow-cyan-500/20' : ''}`}>
                                <div>
                                    <h3 className="font-bold text-white">{judge.name}</h3>
                                    <p className="text-sm text-cyan-400">{judge.title}</p>
                                    <p className="text-xs text-gray-400 mt-1">{judge.personality}</p>
                                </div>
                            </GlassCard>
                        ))}
                     </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default VCSimulationPage;