import { useAuth } from '../auth/useAuth';
import { PLAN_PRICES } from '../utils/planAccess';
import RazorpayButton from '../payments/RazorpayButton';
import { Check, Star } from 'lucide-react';

const UpgradePlan = () => {
  const { user, profile } = useAuth();

  const plans = [
    {
      name: 'Pro',
      price: PLAN_PRICES.pro,
      features: [
        'Access to all weeks',
        'Full task submissions',
        'Real-world projects',
        'Skill certificates',
        'Priority support'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: PLAN_PRICES.premium,
      features: [
        'Everything in Pro',
        'Internship opportunities',
        'Company connections',
        'Premium certificates',
        'Career guidance',
        '1-on-1 mentorship'
      ],
      popular: true
    }
  ];

  const handlePaymentSuccess = (response) => {
    alert('Payment successful! Admin will verify and upgrade your plan within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-jet-black mb-4">Upgrade Your Plan</h1>
          <p className="text-xl text-gray-600">Unlock your full potential with premium features</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                plan.popular ? 'ring-2 ring-rapido-yellow' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-rapido-yellow text-jet-black px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-jet-black mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-jet-black mb-2">
                  ₹{plan.price}
                  <span className="text-lg text-gray-600 font-normal">/lifetime</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <RazorpayButton
                plan={plan.name.toLowerCase()}
                userId={user?.uid}
                onSuccess={handlePaymentSuccess}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 shadow-sm">
          <h3 className="text-xl font-bold text-jet-black mb-4">Why Upgrade?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Check className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-jet-black mb-2">Verified Skills</h4>
              <p className="text-gray-600 text-sm">Get certificates that companies trust</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-jet-black mb-2">Premium Access</h4>
              <p className="text-gray-600 text-sm">Unlock exclusive internship opportunities</p>
            </div>
            
            <div className="text-center">
              <div className="bg-rapido-yellow rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Check className="h-8 w-8 text-jet-black" />
              </div>
              <h4 className="font-semibold text-jet-black mb-2">Career Ready</h4>
              <p className="text-gray-600 text-sm">Stand out to top companies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePlan;