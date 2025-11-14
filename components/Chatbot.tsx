import React, { useState, useRef, useEffect } from 'react';
import { getChatbotResponse } from '../services/geminiService';
import GlassCard from './GlassCard';

interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);
    
    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            const botResponseText = await getChatbotResponse(newMessages);
            const botMessage: ChatMessage = { role: 'model', parts: [{ text: botResponseText }] };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting. Please try again." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fab-chatbot w-16 h-16 rounded-full btn-primary text-white text-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform"
                title="Open AI Assistant"
            >
                <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'}`}></i>
            </button>

            {isOpen && (
                <div className="chatbot-window">
                    <GlassCard className="w-full h-full flex flex-col">
                        <header className="p-4 border-b border-white/10 flex-shrink-0">
                            <h3 className="font-bold text-lg text-white">BizBot Assistant</h3>
                            <p className="text-sm text-gray-400">Your personal business helper.</p>
                        </header>
                        <main className="flex-grow p-4 overflow-y-auto space-y-4">
                             {messages.length === 0 && (
                                <div className="text-center text-gray-400 text-sm h-full flex items-center justify-center">
                                    <p>Ask me anything about business, startups, or marketing!</p>
                                </div>
                            )}
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex items-start gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] text-sm p-3 rounded-xl ${msg.role === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white/10 text-gray-200 rounded-bl-none'}`}>
                                        {msg.parts[0].text}
                                    </div>
                                </div>
                            ))}
                             {isLoading && (
                                <div className="flex items-end gap-2 justify-start">
                                    <div className="bg-white/10 text-gray-200 rounded-bl-none p-3 rounded-xl flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0s'}}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef}></div>
                        </main>
                        <footer className="p-2 border-t border-white/10 flex-shrink-0">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask a question..."
                                    className="flex-grow bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <button onClick={handleSend} disabled={isLoading || !input.trim()} className="btn-primary text-white rounded-lg h-9 w-9 flex items-center justify-center flex-shrink-0 disabled:bg-gray-600 disabled:cursor-not-allowed">
                                    <i className="fas fa-paper-plane"></i>
                                </button>
                            </div>
                        </footer>
                    </GlassCard>
                </div>
            )}
        </>
    );
};

export default Chatbot;
