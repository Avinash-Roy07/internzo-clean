import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateUserPlan } from '../services/realAuth';
import { useAuth } from '../auth/useAuth';
import { Check, Star, Zap, Crown, ArrowRight, BookOpen, Award, Briefcase, Users, TrendingUp, Shield, Sparkles } from 'lucide-react';

const ProgramSelection = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [loading, setLoading] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const { profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const programs = [
    {
      id: 'free',
      name: 'Explorer',
      subtitle: 'Get started for free',
      price: 'Free',
      originalPrice: null,
      duration: 'Forever',
      icon: BookOpen,
      popular: false,
      savings: null,
      features: [
        'Access to Week 1 content',
        'Basic skill introduction',
        'Community support',
        'Progress tracking',
        'Certificate of participation'
      ]
    },
    {
      id: 'pro',
      name: 'Achiever Pro',
      subtitle: 'Most popular choice',
      price: '₹499',
      originalPrice: '₹999',
      duration: 'per month',
      icon: Zap,
      popular: true,
      savings: '50% OFF',
      features: [
        'Complete access to all weeks',
        'Real-world project submissions',
        'Industry-standard skill verification',
        'Personalized feedback on tasks',
        'Skill completion certificates',
        'Priority community support',
        'Resume-worthy project portfolio',
        'Mentor guidance sessions'
      ]
    },
    {
      id: 'premium',
      name: 'Professional Elite',
      subtitle: 'Career transformation',
      price: '₹999',
      originalPrice: '₹1,999',
      duration: 'per month',
      icon: Crown,
      popular: false,
      savings: '50% OFF',
      features: [
        'Everything in Achiever Pro',
        'Exclusive internship opportunities',
        'Direct company connections',
        'Premium skill certificates',
        'Career guidance & mentorship',
        '1-on-1 interview preparation',
        'Salary negotiation support',
        'Industry networking events',
        'Job placement assistance',
        'LinkedIn profile optimization'
      ]
    }
  ];

  const handlePlanSelect = async () => {
    if (selectedPlan === 'free') {
      navigate('/student');
      return;
    }

    // Navigate to payment page with selected plan
    navigate('/student/payment', { state: { plan: selectedPlan } });
  };

  return (
    <div className="min-h-screen bg-pure-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rapido-yellow/10 to-primary-50">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-rapido-yellow/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center bg-rapido-yellow/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-rapido-yellow/30">
              <Sparkles className="h-5 w-5 text-rapido-red mr-2" />
              <span className="text-jet-black font-semibold">Limited Time Offer - 50% OFF</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-jet-black mb-6 leading-tight">
              Choose Your
              <span className="text-rapido-red"> Success </span>
              Path
            </h1>
            
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
              Transform your career with industry-verified skills. Join thousands of students who landed their dream internships and jobs.
            </p>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              Choose Your Plan
            </h2>
            <p className="text-lg text-gray-600">
              Select the plan that best fits your learning goals
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {programs.map((program, index) => {
              const IconComponent = program.icon;
              const isSelected = selectedPlan === program.id;
              
              return (
                <div
                  key={program.id}
                  onClick={() => setSelectedPlan(program.id)}
                  className={`relative bg-white rounded-lg border-2 p-8 cursor-pointer transition-all duration-200 ${
                    isSelected 
                      ? 'border-blue-600 shadow-lg' 
                      : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                  } ${program.popular ? 'ring-2 ring-blue-600 ring-opacity-50' : ''}`}
                >
                  {program.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                        Most Popular
                      </div>
                    </div>
                  )}

                  {program.savings && (
                    <div className="absolute -top-3 -right-3">
                      <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        {program.savings}
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <div className={`${
                      program.id === 'free' 
                        ? 'bg-gray-100' 
                        : program.id === 'pro' 
                        ? 'bg-blue-600' 
                        : 'bg-indigo-600'
                    } rounded-full p-4 w-16 h-16 mx-auto mb-6`}>
                      <IconComponent className={`h-8 w-8 mx-auto ${
                        program.id === 'free' ? 'text-gray-600' : 'text-white'
                      }`} />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{program.name}</h3>
                    <p className="text-gray-600 text-sm mb-6">{program.subtitle}</p>
                    
                    <div className="mb-6">
                      {program.originalPrice && (
                        <div className="text-gray-500 line-through text-sm mb-2">{program.originalPrice}</div>
                      )}
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-gray-900">{program.price}</span>
                        {program.duration !== 'Forever' && (
                          <span className="text-gray-600 text-base ml-2">/{program.duration.split(' ')[1]}</span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm mt-2">{program.duration === 'Forever' ? 'No monthly fees' : 'Billed monthly'}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {program.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <div className="bg-green-100 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                    isSelected 
                      ? 'bg-blue-600 text-white' 
                      : program.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                    {isSelected ? 'Selected' : 'Select Plan'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-12 mb-16">
            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-12">
              Trusted by Students Worldwide
            </h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Users, title: '50,000+', subtitle: 'Active Students' },
                { icon: Award, title: '95%', subtitle: 'Success Rate' },
                { icon: Briefcase, title: '2,500+', subtitle: 'Job Placements' },
                { icon: TrendingUp, title: '40%', subtitle: 'Avg Salary Boost' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gray-50 rounded-lg p-6 mb-4">
                    <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.title}</div>
                    <div className="text-gray-600 text-sm">{stat.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Section */}
          <div className="text-center bg-gray-900 rounded-lg p-12 text-white">
            <h3 className="text-3xl font-semibold mb-4">
              Ready to Start Learning?
            </h3>
            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
              Join thousands of students who have transformed their careers with our comprehensive learning platform
            </p>
            
            <button
              onClick={handlePlanSelect}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-8 rounded-lg text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center mx-auto"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Processing...
                </>
              ) : (
                <>  
                  {selectedPlan === 'free' ? 'Start Free' : 'Continue to Payment'}
                  <ArrowRight className="h-5 w-5 ml-3" />
                </>
              )}
            </button>
            
            <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Secure Payment
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 mr-2" />
                Certified Learning
              </div>
              <div className="flex items-center">
                <Sparkles className="h-4 w-4 mr-2" />
                Instant Access
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramSelection;