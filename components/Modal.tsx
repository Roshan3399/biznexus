import React from 'react';
import ReactDOM from 'react-dom';
import GlassCard from './GlassCard';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <div className="modal-backdrop" onClick={onClose}></div>
            <div className="modal-content w-[90vw] max-w-4xl h-[85vh]">
                <GlassCard className="w-full h-full flex flex-col">
                    <header className="p-4 border-b border-white/10 flex justify-between items-center flex-shrink-0">
                        <h2 className="text-xl font-bold text-white">{title}</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                            <i className="fas fa-times text-2xl"></i>
                        </button>
                    </header>
                    <main className="flex-1 p-6 overflow-y-auto text-gray-300 min-h-0">
                        {children}
                    </main>
                </GlassCard>
            </div>
        </>,
        document.getElementById('modal-root')!
    );
};

export default Modal;