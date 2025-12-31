import { X } from 'lucide-react';
import React from 'react';

interface FailureDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export const FailureDialog: React.FC<FailureDialogProps> = ({
  isOpen,
  onClose,
  title,
  message,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed top-8 z-50 animate-in slide-in-from-right-2 duration-300">
      <div
        className="bg-[#7F1D1D] rounded-xl p-4 shadow-lg max-w-lg relative"
      >
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            {/* <div className="flex items-center gap-2 mb-2">
              <LucideFileWarning className="w-5 h-5 text-error" />
              <h3 className="text-white font-semibold text-lg">{title}</h3>
            </div> */}
            <p className="text-white text-sm leading-relaxed">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-white hover:text-white/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FailureDialog;
