import React from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppButtonProps {
  onContactClick: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  onContactClick,
}) => {
  return (
    <div className="fixed right-5 bottom-5 z-30">
      <span
        aria-hidden="true"
        className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-primary"
      />
      <button
        type="button"
        onClick={onContactClick}
        aria-label="Entrar em contato com a Panificadora Primícias"
        title="Entrar em contato"
        className="relative flex h-13 w-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-cta transition-transform duration-200 hover:scale-105 hover:bg-primary-hover active:scale-95 cursor-pointer"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
};
