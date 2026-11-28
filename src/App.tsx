import React, { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import type { OrderItem } from './types';

export default function App() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const contactNameRef = useRef<HTMLInputElement>(null);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  const handleAddItem = useCallback(
    (item: { id: string; name: string; price: number; unitLabel: string }) => {
      setOrderItems((prev) => {
        const existing = prev.find((entry) => entry.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
    },
    []
  );

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setOrderItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const handleClearOrder = useCallback(() => {
    setOrderItems([]);
  }, []);

  return (
    <div className="paper-grain relative min-h-screen bg-background text-foreground selection:bg-primary/15 selection:text-foreground">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar onContactClick={scrollToContact} />

      <main id="conteudo-principal">
        <HeroSection onContactClick={scrollToContact} />

        <ProductsSection
          orderItems={orderItems}
          onAddItem={handleAddItem}
          onUpdateQuantity={handleUpdateQuantity}
          onContactClick={scrollToContact}
        />

        <AboutSection onContactClick={scrollToContact} />

        <ContactSection
          orderItems={orderItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearOrder={handleClearOrder}
          nameInputRef={contactNameRef}
        />
      </main>

      <Footer />

      <FloatingWhatsAppButton onContactClick={scrollToContact} />
    </div>
  );
}
