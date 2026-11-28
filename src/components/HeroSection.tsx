import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';
import { ArrowRight, Wheat } from 'lucide-react';
import { BAKERY_IMAGES, HERO_METRICS } from '../data/bakeryData';

interface HeroSectionProps {
  onContactClick: () => void;
}

const CountUpValue: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial Esquerda */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0, ease: 'easeOut' }}
                className="mb-5 text-sm font-semibold tracking-wide text-secondary-ink"
              >
                Panificação Artesanal · Massa Madre e Confeitaria Fina
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
                className="font-sans font-bold text-foreground tracking-[-0.025em] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
              >
                Pão de fermento vivo, assado no tempo certo.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                Na Panificadora Primícias, cada fornada nasce do tempo certo da massa madre, da manteiga pura e do cuidado de quem recebe você pelo nome. Peça pães, bolos caseiros, doces e salgados frescos diretamente pelo nosso atendimento.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-primary-hover active:scale-[0.98] cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#produtos"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-border-strong bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground whitespace-nowrap shrink-0 transition-all duration-200 hover:brightness-95"
              >
                Explorar cardápio digital
              </a>
            </motion.div>
          </div>

          {/* Coluna Fotográfica Direita */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-border bg-surface shadow-card sm:min-h-[400px]">
              {!imageError ? (
                <img
                  src={BAKERY_IMAGES.heroForno}
                  alt="Pães artesanais dourados e crocantes saindo quentes do forno de pedra na Panificadora Primícias"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover aspect-16/10 lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 bg-surface-warm p-8 text-center">
                  <Wheat className="h-10 w-10 text-secondary-ink" aria-hidden="true" />
                  <p className="font-sans text-xl font-semibold text-foreground">
                    Fornadas quentes de pedra
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: 'var(--gradient-hero-scrim)' }}
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-primary-foreground">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-secondary">
                    Fornada artesanal em pedra
                  </p>
                  <p className="mt-1 font-sans text-lg font-semibold leading-snug sm:text-xl">
                    Casca dourada, vapor leve e aroma de trigo tostado.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Faixa de Métricas Animadas (Full-Width abaixo do split) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-12 grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-surface-elevated shadow-card sm:mt-16 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`p-6 sm:p-7 ${idx === 1 || idx === 3 ? 'sm:border-l sm:border-border lg:border-l-0' : ''} ${idx >= 2 ? 'sm:border-t sm:border-border lg:border-t-0' : ''}`}
            >
              <div className="font-sans text-4xl font-bold tracking-tight text-primary sm:text-5xl tabular-nums">
                <CountUpValue value={metric.value} suffix={metric.suffix} />
              </div>
              <h2 className="mt-2 font-sans text-sm font-bold text-foreground">
                {metric.label}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
