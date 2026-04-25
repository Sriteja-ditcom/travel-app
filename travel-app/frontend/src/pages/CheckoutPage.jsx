import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromCart, clearCart, setCheckoutStep } from '../store/slices/bookingSlice';
import { formatPriceFromUSD } from '../utils/currency';

function generateRef() {
  return 'BK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, checkoutStep } = useSelector((s) => s.booking);
  const { selected: currency, exchangeRates: rates } = useSelector((s) => s.currency);
  const user = useSelector((s) => s.auth.user);

  const [bookingRef] = useState(generateRef);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [payError, setPayError] = useState('');

  const subtotalUSD = useMemo(() => cart.reduce((s, i) => s + i.price, 0), [cart]);
  const taxUSD = subtotalUSD * 0.1;
  const totalUSD = subtotalUSD + taxUSD;

  const fmt = (usd) => formatPriceFromUSD(usd, rates, currency);

  const handlePayment = (e) => {
    e.preventDefault();
    setPayError('');
    if (!cardName.trim()) { setPayError('Enter cardholder name'); return; }
    if (cardNumber.replace(/\s/g, '').length < 16) { setPayError('Enter a valid 16-digit card number'); return; }
    if (!expiry.match(/^\d{2}\/\d{2}$/)) { setPayError('Enter expiry as MM/YY'); return; }
    if (cvv.length < 3) { setPayError('Enter a valid CVV'); return; }
    dispatch(setCheckoutStep(3));
    dispatch(clearCart());
  };

  const steps = ['Review', 'Payment', 'Confirmation'];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Step bar */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-0">
          {steps.map((label, idx) => {
            const step = idx + 1;
            const active = checkoutStep === step;
            const done = checkoutStep > step;
            return (
              <div key={label} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    done ? 'bg-green-500 text-white' : active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {done ? '✓' : step}
                  </div>
                  <span className={`text-xs mt-1 font-medium ${active ? 'text-blue-600' : done ? 'text-green-600' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-1 rounded ${done ? 'bg-green-400' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main panel */}
        <div className="lg:col-span-2">
          {/* Step 1 — Review */}
          {checkoutStep === 1 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-5">Review Your Booking</h2>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-4xl mb-3">🛒</p>
                  <p className="text-gray-500 mb-4">Your cart is empty</p>
                  <button
                    onClick={() => navigate('/hotels/search')}
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-blue-700"
                  >
                    Browse Hotels
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 border border-gray-100 rounded-xl p-4">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-16 rounded-xl object-cover flex-shrink-0"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.roomType}</p>
                          <p className="text-xs text-gray-400 mt-0.5">📍 {item.location}</p>
                          <div className="flex gap-4 mt-1 text-xs text-gray-500">
                            <span>📅 {item.checkIn} → {item.checkOut}</span>
                            <span>🌙 {item.nights} night{item.nights > 1 ? 's' : ''}</span>
                            <span>👥 {item.guests} guest{item.guests > 1 ? 's' : ''}</span>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-blue-600">{fmt(item.price)}</p>
                          <p className="text-xs text-gray-400">{fmt(item.pricePerNight)}/night</p>
                          <button
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-xs text-red-400 hover:text-red-600 mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Guest info (read-only) */}
                  {user && (
                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                      <p className="text-sm font-medium text-gray-700 mb-1">Guest</p>
                      <p className="text-sm text-gray-600">{user.firstName} {user.lastName}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                    </div>
                  )}

                  <button
                    onClick={() => dispatch(setCheckoutStep(2))}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    Continue to Payment
                  </button>
                </>
              )}
            </div>
          )}

          {/* Step 2 — Payment */}
          {checkoutStep === 2 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-1">Payment Information</h2>
              <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2 mb-5">
                Demo mode — no real transaction will occur
              </p>

              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                      setCardNumber(v.replace(/(.{4})/g, '$1 ').trim());
                    }}
                    placeholder="1234 5678 9012 3456"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => {
                        let v = e.target.value.replace(/\D/g, '').slice(0, 4);
                        if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
                        setExpiry(v);
                      }}
                      placeholder="08/27"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">CVV</label>
                    <input
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="123"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {payError && (
                  <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{payError}</p>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => dispatch(setCheckoutStep(1))}
                    className="flex-1 border border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 active:scale-95 transition-all"
                  >
                    Confirm Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3 — Confirmation */}
          {checkoutStep === 3 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
              <p className="text-gray-500 mb-4">
                Your reservation is confirmed. A confirmation email has been sent.
              </p>
              <div className="bg-gray-50 rounded-xl px-5 py-4 inline-block mb-6">
                <p className="text-xs text-gray-400 mb-1">Booking Reference</p>
                <p className="text-xl font-bold tracking-widest text-blue-600">{bookingRef}</p>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => { dispatch(setCheckoutStep(1)); navigate('/dashboard'); }}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  View Bookings
                </button>
                <button
                  onClick={() => { dispatch(setCheckoutStep(1)); navigate('/hotels/search'); }}
                  className="border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition"
                >
                  Book Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        {checkoutStep < 3 && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
              <h3 className="font-bold text-gray-800 mb-4">Order Summary</h3>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate mr-2">{item.name}</span>
                    <span className="font-medium text-gray-800 flex-shrink-0">{fmt(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{fmt(subtotalUSD)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Taxes & Fees (10%)</span>
                  <span>{fmt(taxUSD)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-800 text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-blue-600">{fmt(totalUSD)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center mt-4">Free cancellation · Secure checkout</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
