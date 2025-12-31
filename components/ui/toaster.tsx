'use client';

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { InfoIcon, MessageCircleWarning } from 'lucide-react';
import { ClosedFilledIcon, SuccessFilledIcon } from '../icons';

export function Toaster() {
  const { toasts } = useToast();

  const renderDinamicIcon = (variant: string) => {
    switch (variant) {
      case 'error':
        return <ClosedFilledIcon className="text-error" />;
      case 'success':
        return <SuccessFilledIcon className="text-mint" />;
      case 'info':
        return <InfoIcon className="text-" />;
      case 'warning':
        return <MessageCircleWarning className="text-[#E39125]" />;
      default:
        return null;
    }
  };

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        return (
          <Toast
            key={id}
            className={cn(['border-[#0E534D] bg-gradient-to-r from-pine-900 to-[#003330]'])}
            {...props}
          >
            <div className="grid gap-1">
              {title && (
                <ToastTitle className="flex gap-2 text-white">
                  {renderDinamicIcon(variant as string)}
                  {title}
                </ToastTitle>
              )}
              {description && (
                <ToastDescription className="text-white">{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className="bg-darkpine-900 rounded-full text-white opacity-100 hover:text-white" />
          </Toast>
        );
      })}
      <ToastViewport className="gap-3" />
    </ToastProvider>
  );
}
