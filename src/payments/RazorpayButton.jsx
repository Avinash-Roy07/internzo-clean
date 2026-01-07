import { useState } from 'react';
import { PLAN_PRICES } from '../utils/planAccess';
import { doc, addDoc, collection } from 'firebase/firestore';
import { db } from '../services/firebase';

const RazorpayButton = ({ plan, userId, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    const options = {
      key: 'rzp_test_your_key_here', // Replace with your Razorpay key
      amount: PLAN_PRICES[plan] * 100, // Amount in paise
      currency: 'INR',
      name: 'Internzo',
      description: `${plan.toUpperCase()} Plan Upgrade`,
      handler: async function (response) {
        try {
          // Save payment record for admin verification
          await addDoc(collection(db, 'payments'), {
            userId,
            plan,
            razorpayPaymentId: response.razorpay_payment_id,
            amount: PLAN_PRICES[plan],
            verified: false,
            createdAt: new Date().toISOString()
          });

          onSuccess && onSuccess(response);
        } catch (error) {
          console.error('Payment save error:', error);
        }
      },
      prefill: {
        name: 'Student Name',
        email: 'student@example.com'
      },
      theme: {
        color: '#FFD700'
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    setLoading(false);
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="w-full bg-rapido-yellow hover:bg-primary-600 text-jet-black font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
    >
      {loading ? 'Processing...' : `Pay ₹${PLAN_PRICES[plan]}`}
    </button>
  );
};

export default RazorpayButton;