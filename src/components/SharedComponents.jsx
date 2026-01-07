import { Lock } from 'lucide-react';

export const PlanBadge = ({ plan }) => {
  const colors = {
    free: 'bg-gray-100 text-gray-800',
    pro: 'bg-blue-100 text-blue-800',
    premium: 'bg-rapido-yellow text-jet-black'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[plan] || colors.free}`}>
      {plan?.toUpperCase() || 'FREE'}
    </span>
  );
};

export const LockedOverlay = ({ onUpgrade }) => (
  <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg">
    <div className="text-center">
      <Lock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
      <p className="text-gray-600 mb-3">Upgrade to unlock</p>
      <button
        onClick={onUpgrade}
        className="bg-rapido-yellow hover:bg-primary-600 text-jet-black px-4 py-2 rounded-lg font-medium"
      >
        Upgrade Plan
      </button>
    </div>
  </div>
);

export const ProgressBar = ({ progress, total }) => {
  const percentage = total > 0 ? (progress / total) * 100 : 0;
  
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className="bg-rapido-yellow h-2 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};