import { X } from 'lucide-react';
import React from 'react';

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export const SuccessDialog: React.FC<SuccessDialogProps> = ({
  isOpen,
  onClose,
  title,
  message,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed top-20 right-8 z-50 animate-in slide-in-from-right-2 duration-300">
      <div
        className="bg-[#001C1B] rounded-xl p-4 shadow-lg max-w-lg border border-[#0E534D] relative"
        style={{
          backgroundImage: 'url(/images/bg-toast-container.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <img src="/icons/ic-check-circle.svg" alt="Check Circle" className="w-5 h-5" />
              <h3 className="text-white font-semibold text-lg">{title}</h3>
            </div>
            <p className="text-white text-sm leading-relaxed">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 rounded-full p-1 bg-[#0E534D] hover:bg-[#0E534D]/80 text-white hover:text-white/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessDialog;
