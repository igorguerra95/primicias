import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Minus, Plus, ShoppingBag, Wheat } from 'lucide-react';
import {
  CATEGORIES,
  DIGITAL_MENU_ITEMS,
  FEATURED_PRODUCTS,
  formatBRL,
} from '../data/bakeryData';
import type { MenuItem, OrderItem, ProductCategory } from '../types';

interface ProductsSectionProps {
  orderItems: OrderItem[];
  onAddItem: (item: { id: string; name: string; price: number; unitLabel: string }) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onContactClick: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  orderItems,
  onAddItem,
  onUpdateQuantity,
  onContactClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredFeatured = useMemo(() => {
    if (selectedCategory === 'Todos') return FEATURED_PRODUCTS;
    return FEATURED_PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'Todos') return DIGITAL_MENU_ITEMS;
    return DIGITAL_MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const getItemQuantity = (id: string) =>
    orderItems.find((orderItem) => orderItem.id === id)?.quantity ?? 0;

  const totalCount = orderItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalValue = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleMenuAdd = (menuItem: MenuItem) => {
    onAddItem({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      unitLabel: menuItem.unitLabel,
    });
  };

  return (
    <section id="produtos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-14 sm:mb-16" aria-hidden="true" />

        {/* Cabeçalho da Seção + Abas de Filtro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-secondary-ink">
              Cardápio Digital
            </p>
            <h2
              className="mt-2 font-sans font-bold tracking-[-0.025em] leading-[1.08] text-foreground text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Pães, bolos, doces e salgados com sabor de mesa farta.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Explore nossa vitrine do dia e monte sua seleção para encomenda ou retirada. Todos os valores são transparentes e atualizados para facilitar o seu pedido.
            </p>
          </div>

          {/* Controle Segmentado de Categorias */}
          <div
            role="tablist"
            aria-label="Filtrar produtos por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface p-1.5 self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-elevated'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grade Fotográfica de Destaques */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 sm:gap-8 ${
            filteredFeatured.length === 1
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {filteredFeatured.map((product, index) => {
            const qty = getItemQuantity(product.id);
            const hasImageError = Boolean(brokenImages[product.id]);

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: 'easeOut' }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <div>
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-surface">
                    {!hasImageError ? (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-warm p-6 text-center">
                        <Wheat className="h-8 w-8 text-secondary-ink" aria-hidden="true" />
                        <span className="font-sans text-base font-semibold text-foreground">
                          {product.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <span className="text-secondary-ink font-semibold">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.portion}</span>
                    </div>

                    <h3 className="mt-2 font-sans text-lg font-bold leading-snug text-foreground">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-muted-foreground">{product.batchNote}</span>
                    <span className="font-sans text-lg font-bold text-foreground tabular-nums">
                      {formatBRL(product.price)}
                    </span>
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        onAddItem({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          unitLabel: product.portion,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-background px-4 py-2 text-xs font-semibold text-foreground whitespace-nowrap shrink-0 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Selecionar</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-surface p-1">
                      <button
                        type="button"
                        aria-label={`Remover uma unidade de ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-elevated cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[20px] text-center text-sm font-bold text-foreground tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Adicionar uma unidade de ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-elevated cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Tabela Editorial Completa do Cardápio Digital */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-14 rounded-2xl border border-border bg-surface-elevated p-6 shadow-card sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-secondary-ink">
                Seleção completa do forno e da confeitaria
              </p>
              <h3 className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Cardápio Completo para Retirada ou Encomenda
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Exibindo <span className="font-semibold text-foreground tabular-nums">{filteredMenu.length}</span>{' '}
              {filteredMenu.length === 1 ? 'item artesanal' : 'itens artesanais'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
            {filteredMenu.map((item) => {
              const qty = getItemQuantity(item.id);

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 border-b border-border py-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-secondary-ink">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.unitLabel}</span>
                      {item.highlight && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-primary">{item.highlight}</span>
                        </>
                      )}
                    </div>

                    <h4 className="mt-1 font-sans text-base font-bold text-foreground">
                      {item.name}
                    </h4>

                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2 shrink-0">
                    <span className="font-sans text-base font-bold text-foreground tabular-nums">
                      {formatBRL(item.price)}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => handleMenuAdd(item)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground whitespace-nowrap shrink-0 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Incluir</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 rounded-lg border border-border bg-surface p-1">
                        <button
                          type="button"
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-elevated cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[20px] text-center text-sm font-bold text-foreground tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-elevated cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Barra Inline de Resumo da Encomenda */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-secondary text-secondary-foreground">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                {totalCount > 0 ? (
                  <>
                    <p className="text-sm font-bold text-foreground">
                      Sua seleção para encomenda:{' '}
                      <span className="tabular-nums">{totalCount}</span>{' '}
                      {totalCount === 1 ? 'item' : 'itens'} ·{' '}
                      <span className="text-primary tabular-nums">{formatBRL(totalValue)}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Os itens escolhidos já serão incluídos automaticamente no formulário de atendimento abaixo.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-bold text-foreground">
                      Quer montar uma cesta ou encomenda sob medida?
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Selecione os itens acima ou fale diretamente conosco para combinar quantidades e sabores.
                    </p>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-cta whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-primary-hover active:scale-[0.98] cursor-pointer"
            >
              <span>Entrar em contato</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
