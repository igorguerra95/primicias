import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Wheat } from 'lucide-react';
import { BAKERY_IMAGES, CRAFT_PILLARS } from '../data/bakeryData';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="sobre" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-14 sm:mb-16" aria-hidden="true" />

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Imagem Artesanal à Esquerda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-border bg-surface shadow-card sm:min-h-[440px]">
              {!imageError ? (
                <img
                  src={BAKERY_IMAGES.sobreTradicao}
                  alt="Mãos do padeiro enfarinhadas modelando massa de fermentação natural sobre bancada de madeira"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover aspect-4/3 lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 bg-surface-warm p-8 text-center">
                  <Wheat className="h-10 w-10 text-secondary-ink" aria-hidden="true" />
                  <p className="font-sans text-xl font-semibold text-foreground">
                    Ofício diário de panificação
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Narrativa de Tradição e Ofício à Direita */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            className="flex flex-col justify-between lg:col-span-6 lg:py-2"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-secondary-ink">
                Nossa Tradição
              </p>
              <h2
                className="mt-2 font-sans font-bold tracking-[-0.025em] leading-[1.1] text-foreground text-balance"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.95rem)' }}
              >
                Tradição que acorda antes do sol para respeitar o tempo da massa.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                A Panificadora Primícias nasceu do desejo simples de devolver ao bairro o sabor verdadeiro do pão feito sem pressa. Cada receita passa pelas mãos dos nossos padeiros e confeiteiros antes de ganhar o calor da pedra e ir para a sua mesa.
              </p>

              <div className="mt-8 divide-y divide-border border-t border-b border-border">
                {CRAFT_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-sans text-base font-bold text-primary tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="font-sans text-base font-bold text-foreground">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-8 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bloco Dedicado de Encomendas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-14 rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold tracking-wide text-secondary-ink">
                Encomendas Sob Medida
              </p>
              <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
                Mesas de café, reuniões e celebrações com fornada exclusiva para o seu horário.
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Preparamos caixas de café da manhã, bolos caseiros inteiros, tábuas de pães artesanais e centos de salgados assados na hora. Combine os sabores e a quantidade de pessoas diretamente conosco.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-foreground sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <span className="font-sans text-base font-bold text-primary tabular-nums">01.</span>
                  <p className="mt-1 font-semibold">Escolha os sabores</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Monte sua lista no cardápio ou peça sugestão de combinações.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <span className="font-sans text-base font-bold text-primary tabular-nums">02.</span>
                  <p className="mt-1 font-semibold">Alinhe data e horário</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Assamos próximo ao momento combinado para garantir frescor.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <span className="font-sans text-base font-bold text-primary tabular-nums">03.</span>
                  <p className="mt-1 font-semibold">Retire ou receba</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Embalagem cuidadosa para preservar textura, aroma e temperatura.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-primary-hover active:scale-[0.98] sm:w-auto cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-muted-foreground lg:text-right">
                Atendimento amigável para pedidos individuais e corporativos.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
