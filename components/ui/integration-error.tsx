import React from 'react';

interface IntegrationErrorProps {
  isVisible: boolean;
  message?: string;
  onDismiss?: () => void;
}

const IntegrationError: React.FC<IntegrationErrorProps> = ({
  isVisible,
  message = 'Oops your integration is not success, please check again your credential.',
  onDismiss,
}) => {
  if (!isVisible) return null;

  return (
    <div className="bg-[#7F1D1D] rounded-2xl p-4 sm:p-6 relative w-[60%] mx-auto">
      <div className="flex items-center gap-3">
        <span className="text-gray-200 text-sm sm:text-base">{message}</span>
        {/* {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-gray-300 hover:text-white transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        )} */}
      </div>
    </div>
  );
};

export default IntegrationError;
