import React, { useState } from 'react';

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock billing data
  const billingSummary = {
    tuition: 5000,
    fees: 200,
    scholarships: -500,
    total: 4700,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock payment processing
    setTimeout(() => {
      if (paymentMethod === 'card' && (!cardNumber || !expiry || !cvv)) {
        setError('Payment unsuccessful. Please check your card details or try a different method.');
      } else {
        setSuccess('Payment received. Thank you. A receipt has been emailed to you.');
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-[1220px] ml-30 mx-auto px-4">
        {/* Student Header */}
        <div className="bg-white rounded-[16px] shadow-lg p-6 mb-8 border border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="https://via.placeholder.com/80" alt="Profile" className="w-16 h-16 rounded-full border-2 border-amber-500" />
              <div>
                <h1 className="text-2xl font-serif font-bold text-slate-900">Abdullahi M</h1>
                <p className="text-slate-600 font-poppins">ID: STU2024001 | Computer Science | Junior</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500 font-poppins">{new Date().toLocaleDateString()}</p>
              <p className="text-sm text-slate-500 font-poppins">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>
          {/* Progress Tracker */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-poppins text-slate-700">Payment Progress</span>
              <span className="text-sm font-poppins text-slate-700">0%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: '0%' }}></div>
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-6 text-center">Tuition & Payments</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Billing Summary */}
          <div className="bg-white p-6 rounded-[16px] shadow-lg border border-slate-200">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-4">Billing Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between font-poppins text-slate-800">
                <span>Tuition</span>
                <span>${billingSummary.tuition.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-poppins text-slate-800">
                <span>Fees</span>
                <span>${billingSummary.fees.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-poppins text-green-600">
                <span>Scholarships</span>
                <span>${billingSummary.scholarships.toLocaleString()}</span>
              </div>
              <hr className="border-slate-300" />
              <div className="flex justify-between font-bold font-serif text-slate-900 text-lg">
                <span>Total Due</span>
                <span>${billingSummary.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white p-6 rounded-[16px] shadow-lg border border-slate-200">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-4">Make Payment</h2>
            <p className="text-slate-700 font-poppins mb-6">
              Review your statement and submit payment by the due date.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 font-poppins mb-2">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-[8px] font-poppins focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  title="Accepted: Visa, MasterCard, Discover, Bank Transfer."
                >
                  <option value="">Select Method</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="bank">Bank Transfer</option>
                  <option value="account">Campus Account</option>
                </select>
              </div>

              {paymentMethod === 'card' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 font-poppins mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-[8px] font-poppins focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 font-poppins mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-[8px] font-poppins focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 font-poppins mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-[8px] font-poppins focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </>
              )}

              {error && <p className="text-red-600 font-poppins bg-red-50 p-3 rounded-[8px] border border-red-200" role="alert">{error}</p>}
              {success && <p className="text-green-600 font-poppins bg-green-50 p-3 rounded-[8px] border border-green-200">{success}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white py-3 px-4 rounded-[16px] hover:bg-slate-800 font-serif font-bold shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : 'Pay Tuition'}
              </button>
            </form>
            <div className="mt-4 p-3 bg-amber-50 rounded-[8px] border border-amber-200">
              <p className="text-xs text-amber-800 font-poppins flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Security note: Payments are processed securely. We do not store full card numbers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;