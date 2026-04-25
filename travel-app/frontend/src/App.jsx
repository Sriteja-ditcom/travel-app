import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

// Pages
import HomePage from './pages/HomePage';
import HotelSearchPage from './pages/HotelSearchPage';
import HotelDetailsPage from './pages/HotelDetailsPage';
import SocialFeedPage from './pages/SocialFeedPage';
import CheckoutPage from './pages/CheckoutPage';
import DashboardPage from './pages/DashboardPage';
import LoginPageV2 from './pages/LoginPageV2';
import AuthSuccessPage from './pages/AuthSuccessPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import CurrencySelector from './components/CurrencySelector';

// Currency
import { setExchangeRates } from './store/slices/currencySlice';
import { fetchExchangeRates } from './services/api/exchangeRateAPI';

function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { selected: currency } = useSelector((s) => s.currency);

  // Fetch live exchange rates once currency is selected (or on mount if already saved)
  useEffect(() => {
    if (!currency) return;
    fetchExchangeRates().then((rates) => {
      dispatch(setExchangeRates(rates));
    });
  }, [currency, dispatch]);

  return (
    <Router>
      {/* Currency selector overlays everything on first visit */}
      <CurrencySelector />

      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hotels/search" element={<HotelSearchPage />} />
            <Route path="/hotels/:id" element={<HotelDetailsPage />} />
            <Route path="/feed" element={<SocialFeedPage />} />
            <Route path="/checkout" element={isAuthenticated ? <CheckoutPage /> : <LoginPageV2 />} />
            <Route path="/dashboard" element={isAuthenticated ? <DashboardPage /> : <LoginPageV2 />} />
            <Route path="/profile" element={isAuthenticated ? <ProfilePage /> : <LoginPageV2 />} />
            <Route path="/edit-profile" element={isAuthenticated ? <EditProfilePage /> : <LoginPageV2 />} />
            <Route path="/login" element={<LoginPageV2 />} />
            <Route path="/auth-success" element={<AuthSuccessPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
