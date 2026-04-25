import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrency, CURRENCIES } from '../store/slices/currencySlice';
import { fetchExchangeRates } from '../services/api/exchangeRateAPI';
import { setExchangeRates } from '../store/slices/currencySlice';

const REGIONS = ['Americas', 'Europe', 'Europe (EU)', 'Asia', 'Oceania', 'Middle East'];

export default function CurrencySelector() {
  const dispatch = useDispatch();
  const { showSelector } = useSelector((s) => s.currency);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  if (!showSelector) return null;

  const filtered = CURRENCIES.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirm = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      const rates = await fetchExchangeRates();
      dispatch(setExchangeRates(rates));
    } catch { /* use fallback rates */ }
    dispatch(setCurrency(selected));
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-blue-900/95 to-indigo-900/95 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <h1 className="text-2xl font-bold mb-1">Welcome to TravelApp ✈️</h1>
          <p className="text-blue-100 text-sm">Select your preferred currency to see prices in your local currency</p>
        </div>

        {/* Search */}
        <div className="px-6 pt-4 pb-2">
          <input
            type="text"
            placeholder="Search currency..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        </div>

        {/* Currency Grid */}
        <div className="flex-1 overflow-y-auto px-6 pb-4">
          {REGIONS.map((region) => {
            const regionCurrencies = filtered.filter((c) => c.region === region);
            if (!regionCurrencies.length) return null;
            return (
              <div key={region} className="mb-4">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{region}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {regionCurrencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setSelected(c)}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all hover:border-blue-400 hover:bg-blue-50 ${
                        selected?.code === c.code
                          ? 'border-blue-500 bg-blue-50 shadow-sm'
                          : 'border-gray-100 bg-gray-50'
                      }`}
                    >
                      <span className="text-2xl">{c.flag}</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-sm">{c.code}</p>
                        <p className="text-xs text-gray-500 truncate">{c.name}</p>
                      </div>
                      {selected?.code === c.code && (
                        <span className="ml-auto text-blue-600 font-bold text-lg">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          {!filtered.length && (
            <p className="text-center text-gray-400 py-8">No currencies found.</p>
          )}
        </div>

        {/* Footer */}
        <div className="border-t px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between">
            {selected ? (
              <p className="text-sm text-gray-600">
                Selected: <span className="font-semibold text-blue-600">{selected.flag} {selected.name} ({selected.code})</span>
              </p>
            ) : (
              <p className="text-sm text-gray-400">Please select a currency to continue</p>
            )}
            <button
              onClick={handleConfirm}
              disabled={!selected || loading}
              className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Fetching rates...</>
              ) : (
                'Continue →'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
