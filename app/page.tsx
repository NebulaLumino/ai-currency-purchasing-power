'use client';
import { useState } from 'react';

const ACCENT = { h: 175, s: 55, l: 45 };

export default function CurrencyPurchasingPower() {
  const [homeCurrency, setHomeCurrency] = useState('');
  const [destCurrency, setDestCurrency] = useState('');
  const [budget, setBudget] = useState('');
  const [categories, setCategories] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const accent = `hsl(${ACCENT.h}, ${ACCENT.s}%, ${ACCENT.l}%)`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ homeCurrency, destCurrency, budget, categories }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold" style={{ color: accent }}>💱 AI Currency & Purchasing Power</h1>
        <p className="text-gray-400 text-sm mt-1">Cost-of-living comparison & budget converter</p>
      </header>
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-6xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="lg:w-1/3 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Your Home Currency</label>
            <input value={homeCurrency} onChange={e => setHomeCurrency(e.target.value)} required placeholder="e.g. USD, EUR, GBP" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Destination Currency</label>
            <input value={destCurrency} onChange={e => setDestCurrency(e.target.value)} required placeholder="e.g. JPY, THB, MXN" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Daily Budget (Home Currency)</label>
            <input value={budget} onChange={e => setBudget(e.target.value)} required placeholder="e.g. 100" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Categories of Interest</label>
            <input value={categories} onChange={e => setCategories(e.target.value)} placeholder="e.g. Groceries, transport, entertainment" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <button type="submit" disabled={loading} style={{ backgroundColor: accent }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? 'Converting...' : 'Compare Purchasing Power'}
          </button>
        </form>
        <div className="lg:w-2/3">
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-white/20 border-t-current rounded-full animate-spin" style={{ color: accent }} />
            </div>
          )}
          {!loading && result && (
            <div className="bg-gray-800/30 border border-white/10 rounded-xl p-6 prose prose-invert prose-sm max-w-none overflow-auto whitespace-pre-wrap" style={{ color: '#e5e7eb' }}>
              {result}
            </div>
          )}
          {!loading && !result && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500 border border-dashed border-white/10 rounded-xl">
              <span className="text-4xl mb-2">💱</span>
              <p>Currency analysis will appear here</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
