
import React, { useState, useMemo } from 'react';
import GlassCard from '../components/GlassCard';
import { DUMMY_TERMS } from '../constants';

const TermsExplainerPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(DUMMY_TERMS.map(t => t.category)))];

  const filteredTerms = useMemo(() => {
    return DUMMY_TERMS.filter(term => {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) || term.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
      <h1 className="text-4xl font-bold text-white mb-2 text-center">Business Learning Glossary</h1>
      <p className="text-center text-gray-300 mb-10">Your dictionary for all things startup. Simplified and explained.</p>

      <div className="mb-8 p-4 bg-white/5 rounded-lg flex flex-col sm:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Search for a term..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:flex-grow bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-auto bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTerms.length > 0 ? filteredTerms.map(term => (
          <GlassCard key={term.term} className="p-6">
            <h3 className="text-xl font-bold text-blue-400">{term.term}</h3>
            <p className="mt-2 text-gray-300">{term.definition}</p>
            <span className="inline-block bg-cyan-500/20 text-cyan-400 text-xs font-semibold mt-4 px-2 py-1 rounded-full">{term.category}</span>
          </GlassCard>
        )) : (
            <p className="text-gray-400 col-span-full text-center">No terms found. Try adjusting your search.</p>
        )}
      </div>
    </div>
  );
};

export default TermsExplainerPage;