import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { storageService } from '../services/storageService';
import type { SavedDraft } from '../types';
import AnalysisResults from '../components/AnalysisResults';

const DraftViewerPage = () => {
    const { draftId } = useParams();
    const [draft, setDraft] = useState<SavedDraft | null>(null);

    useEffect(() => {
        const drafts: SavedDraft[] = storageService.getDrafts();
        const currentDraft = drafts.find(d => d.id.toString() === draftId);
        setDraft(currentDraft || null);
    }, [draftId]);

    if (!draft) {
        return (
            <div className="text-center pt-32 text-white">
                <h1 className="text-2xl">Draft not found</h1>
                <p className="text-gray-400 mt-2">The requested draft could not be located.</p>
                <NavLink to="/dashboard" className="btn-primary mt-6 inline-block px-6 py-2 rounded-lg">
                    Back to Dashboard
                </NavLink>
            </div>
        );
    }
    
    const results = draft.content;

    return (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-white mb-2">Analysis for: "{draft.title}"</h1>
                <p className="text-gray-400">Saved on {new Date(draft.timestamp).toLocaleString()}</p>
            </div>

            <AnalysisResults results={results} />
        </div>
    );
};

export default DraftViewerPage;