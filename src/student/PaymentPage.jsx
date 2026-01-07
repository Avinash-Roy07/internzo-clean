import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { updateUserPlan } from '../services/realAuth';
import { useAuth } from '../auth/useAuth';
import { ArrowLeft, Shield, CreditCard, Smartphone, Wallet, CheckCircle, AlertCircle } from 'lucide-react';

const PaymentPage = () => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentStatus, setPaymentStatus] = useState(null);
  const { profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const selectedPlan = location.state?.plan || 'pro';
  
  const planDetails = {
    pro: {
      name: 'Achiever Pro',
      price: 499,
      originalPrice: 999,
      features: ['Complete course access', 'Real-world projects', 'Skill certificates', 'Mentor guidance']
    },
    premium: {
      name: 'Professional Elite', 
      price: 999,
      originalPrice: 1999,
      features: ['Everything in Pro', 'Exclusive internships', 'Career guidance', 'Job placement support']
    }
  };

  const currentPlan = planDetails[selectedPlan];

  const handlePayment = async () => {
    setLoading(true);

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_live_your_live_key_here', // Use environment variable
      amount: currentPlan.price * 100, // Amount in paise
      currency: 'INR',
      name: 'Internzo',
      description: `${currentPlan.name} - Monthly Subscription`,
      image: 'https://your-domain.com/logo.png', // Your actual logo URL
      handler: async function (response) {
        try {
          // Save payment record
          const paymentData = {
            razorpay_payment_id: response.razorpay_payment_id,
            plan: selectedPlan,
            amount: currentPlan.price,
            email: profile.email,
            timestamp: new Date().toISOString()
          };
          
          // Store payment in localStorage for demo
          const payments = JSON.parse(localStorage.getItem('internzo_payments') || '[]');
          payments.push(paymentData);
          localStorage.setItem('internzo_payments', JSON.stringify(payments));
          
          // Update user plan
          await updateUserPlan(profile.email, selectedPlan);
          
          setPaymentStatus('success');
          setTimeout(() => navigate('/student'), 2000);
        } catch (error) {
          setPaymentStatus('error');
          console.error('Payment processing error:', error);
        }
      },
      prefill: {
        name: profile.name,
        email: profile.email,
        contact: '9999999999' // Add user phone if available
      },
      notes: {
        plan: selectedPlan,
        user_id: profile.email
      },
      theme: {
        color: '#FFD700'
      },
      modal: {
        ondismiss: function() {
          setLoading(false);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      setPaymentStatus('error');
      setLoading(false);
    });
    
    rzp.open();
  };

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-pure-white flex items-center justify-center">
        <div className="text-center">
          <div className="bg-green-100 rounded-full p-6 w-24 h-24 mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
          </div>
          <h2 className="text-3xl font-bold text-jet-black mb-4">Payment Successful!</h2>
          <p className="text-gray-600 mb-6">Your {currentPlan.name} plan is now active.</p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rapido-yellow mx-auto"></div>
          <p className="text-sm text-gray-500 mt-4">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'error') {
    return (
      <div className="min-h-screen bg-pure-white flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 rounded-full p-6 w-24 h-24 mx-auto mb-6">
            <AlertCircle className="h-12 w-12 text-red-600 mx-auto" />
          </div>
          <h2 className="text-3xl font-bold text-jet-black mb-4">Payment Failed</h2>
          <p className="text-gray-600 mb-6">Something went wrong. Please try again.</p>
          <button
            onClick={() => setPaymentStatus(null)}
            className="bg-rapido-yellow hover:bg-primary-600 text-jet-black font-semibold py-3 px-6 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-pure-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-jet-black mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-jet-black">Complete Your Payment</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-pure-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-jet-black mb-6">Order Summary</h2>
            
            <div className="border-2 border-rapido-yellow/20 rounded-xl p-4 mb-6 bg-rapido-yellow/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-jet-black">{currentPlan.name}</h3>
                  <p className="text-gray-600 text-sm">Monthly subscription</p>
                </div>
                <div className="text-right">
                  <div className="text-gray-500 line-through text-sm">₹{currentPlan.originalPrice}</div>
                  <div className="text-2xl font-bold text-jet-black">₹{currentPlan.price}</div>
                </div>
              </div>
              
              <div className="space-y-2">
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-jet-black">₹{currentPlan.price}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Discount (50% OFF)</span>
                <span className="text-green-600">-₹{currentPlan.originalPrice - currentPlan.price}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold text-jet-black border-t pt-2">
                <span>Total</span>
                <span>₹{currentPlan.price}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-pure-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-jet-black mb-6">Payment Method</h2>
            
            <div className="space-y-4 mb-6">
              <div
                onClick={() => setPaymentMethod('card')}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'border-rapido-yellow bg-rapido-yellow/5' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center">
                  <CreditCard className="h-6 w-6 text-gray-600 mr-3" />
                  <div>
                    <div className="font-semibold text-jet-black">Credit/Debit Card</div>
                    <div className="text-sm text-gray-600">Visa, Mastercard, RuPay</div>
                  </div>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('upi')}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'upi' ? 'border-rapido-yellow bg-rapido-yellow/5' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center">
                  <Smartphone className="h-6 w-6 text-gray-600 mr-3" />
                  <div>
                    <div className="font-semibold text-jet-black">UPI</div>
                    <div className="text-sm text-gray-600">PhonePe, Google Pay, Paytm</div>
                  </div>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('wallet')}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'wallet' ? 'border-rapido-yellow bg-rapido-yellow/5' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center">
                  <Wallet className="h-6 w-6 text-gray-600 mr-3" />
                  <div>
                    <div className="font-semibold text-jet-black">Digital Wallet</div>
                    <div className="text-sm text-gray-600">Paytm, PhonePe, Amazon Pay</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-rapido-yellow hover:bg-primary-600 text-jet-black font-bold py-4 px-6 rounded-xl text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-jet-black mr-3"></div>
                  Processing...
                </div>
              ) : (
                `Pay ₹${currentPlan.price}`
              )}
            </button>

            <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
              <Shield className="h-4 w-4 mr-2" />
              Secured by Razorpay • SSL Encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;