'use client';

import { Button } from '@/components/ui/button';

interface MaxItemsModalProps {
  isOpen: boolean;
  onClose: () => void;
  maxItems?: number;
  title?: string;
  description?: string;
  buttonText?: string;
}

export function MaxItemsModal({
  isOpen,
  onClose,
  maxItems = 5,
  title,
  description,
  buttonText = 'Got It',
}: MaxItemsModalProps) {
  if (!isOpen) return null;

  const defaultTitle = `You've selected all ${maxItems} pages`;
  const defaultDescription = `You can only select up to ${maxItems} pages at a time. Please deselect some pages before adding new ones.`;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#002D2B] border border-[#0A655C] rounded-xl p-6 max-w-lg mx-4">
        <h3 className="text-[#8AFF9C] text-lg font-semibold mb-3">{title || defaultTitle}</h3>
        <p className="text-[#E0E4E3] text-sm mb-4">{description || defaultDescription}</p>
        <div className="flex justify-end">
          <Button
            onClick={onClose}
            className="bg-[#74FF8D] text-[#002F2C] hover:bg-[#74FF8D]/80 font-medium text-sm py-2 px-8 rounded-lg"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
}
