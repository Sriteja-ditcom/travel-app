import axios from 'axios';
import { FALLBACK_RATES } from '../../store/slices/currencySlice';

const BASE_URL = 'https://api.exchangerate-api.com/v4/latest/USD';
const CACHE_KEY = 'exchangeRatesCache';
const CACHE_TTL = 3_600_000; // 1 hour

export async function fetchExchangeRates() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return cached.rates;
    }
  } catch { /* ignore */ }

  try {
    const { data } = await axios.get(BASE_URL, { timeout: 8000 });
    const rates = data?.rates ?? {};
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, timestamp: Date.now() }));
    return rates;
  } catch (err) {
    console.warn('Exchange rate fetch failed, using fallback rates:', err.message);
    return FALLBACK_RATES;
  }
}
