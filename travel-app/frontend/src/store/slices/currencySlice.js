import { createSlice } from '@reduxjs/toolkit';

export const CURRENCIES = [
  { code: 'USD', symbol: '$',    name: 'US Dollar',          flag: '🇺🇸', region: 'Americas'     },
  { code: 'INR', symbol: '₹',    name: 'Indian Rupee',       flag: '🇮🇳', region: 'Asia'         },
  { code: 'GBP', symbol: '£',    name: 'British Pound',      flag: '🇬🇧', region: 'Europe'       },
  { code: 'EUR', symbol: '€',    name: 'Euro',               flag: '🇪🇺', region: 'Europe (EU)'  },
  { code: 'AUD', symbol: 'A$',   name: 'Australian Dollar',  flag: '🇦🇺', region: 'Oceania'      },
  { code: 'NZD', symbol: 'NZ$',  name: 'New Zealand Dollar', flag: '🇳🇿', region: 'Oceania'      },
  { code: 'CAD', symbol: 'C$',   name: 'Canadian Dollar',    flag: '🇨🇦', region: 'Americas'     },
  { code: 'CHF', symbol: 'Fr',   name: 'Swiss Franc',        flag: '🇨🇭', region: 'Europe'       },
  { code: 'SEK', symbol: 'kr',   name: 'Swedish Krona',      flag: '🇸🇪', region: 'Europe (EU)'  },
  { code: 'NOK', symbol: 'kr',   name: 'Norwegian Krone',    flag: '🇳🇴', region: 'Europe'       },
  { code: 'DKK', symbol: 'kr',   name: 'Danish Krone',       flag: '🇩🇰', region: 'Europe (EU)'  },
  { code: 'PLN', symbol: 'zł',   name: 'Polish Zloty',       flag: '🇵🇱', region: 'Europe (EU)'  },
  { code: 'CZK', symbol: 'Kč',   name: 'Czech Koruna',       flag: '🇨🇿', region: 'Europe (EU)'  },
  { code: 'HUF', symbol: 'Ft',   name: 'Hungarian Forint',   flag: '🇭🇺', region: 'Europe (EU)'  },
  { code: 'RON', symbol: 'lei',  name: 'Romanian Leu',       flag: '🇷🇴', region: 'Europe (EU)'  },
  { code: 'BGN', symbol: 'лв',   name: 'Bulgarian Lev',      flag: '🇧🇬', region: 'Europe (EU)'  },
  { code: 'JPY', symbol: '¥',    name: 'Japanese Yen',       flag: '🇯🇵', region: 'Asia'         },
  { code: 'SGD', symbol: 'S$',   name: 'Singapore Dollar',   flag: '🇸🇬', region: 'Asia'         },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham',         flag: '🇦🇪', region: 'Middle East'  },
  { code: 'MYR', symbol: 'RM',   name: 'Malaysian Ringgit',  flag: '🇲🇾', region: 'Asia'         },
];

export const FALLBACK_RATES = {
  USD: 1,     INR: 83.5,  GBP: 0.79,  EUR: 0.92,
  AUD: 1.53,  NZD: 1.63,  CAD: 1.36,  CHF: 0.90,
  SEK: 10.42, NOK: 10.55, DKK: 6.88,  PLN: 3.97,
  CZK: 22.7,  HUF: 354,   RON: 4.57,  BGN: 1.80,
  JPY: 149,   SGD: 1.34,  AED: 3.67,  MYR: 4.65,
};

const getSavedCurrency = () => {
  try { return JSON.parse(localStorage.getItem('selectedCurrency')); }
  catch { return null; }
};

const savedCurrency = getSavedCurrency();

const initialState = {
  selected: savedCurrency,
  showSelector: !savedCurrency,
  exchangeRates: FALLBACK_RATES,
};

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency(state, action) {
      state.selected = action.payload;
      state.showSelector = false;
      localStorage.setItem('selectedCurrency', JSON.stringify(action.payload));
    },
    setExchangeRates(state, action) {
      state.exchangeRates = { ...FALLBACK_RATES, ...action.payload };
    },
    openCurrencySelector(state) {
      state.showSelector = true;
    },
  },
});

export const { setCurrency, setExchangeRates, openCurrencySelector } = currencySlice.actions;
export default currencySlice.reducer;
