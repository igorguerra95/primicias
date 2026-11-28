import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { formatBRL } from '../data/bakeryData';
import type { ContactFormState, OrderItem } from '../types';

interface ContactSectionProps {
  orderItems: OrderItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearOrder: () => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  orderItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearOrder,
  nameInputRef,
}) => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    subject: 'Pedido do dia',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    protocol: string;
    name: string;
    phone: string;
    subject: string;
    itemsCount: number;
    total: number;
  } | null>(null);

  const orderTotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const orderCount = orderItems.reduce((acc, item) => acc + item.quantity, 0);

  const formatBrazilianPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para identificarmos seu atendimento.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Verifique o formato do e-mail informado.';
    }

    if (orderItems.length === 0 && formData.message.trim().length < 8) {
      nextErrors.message = 'Descreva os itens desejados ou sua dúvida para continuarmos.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const protocolNumber = `PP-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedReceipt({
      protocol: protocolNumber,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject,
      itemsCount: orderCount,
      total: orderTotal,
    });

    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'Pedido do dia',
      message: '',
    });
    onClearOrder();
  };

  return (
    <section id="contato" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-14 sm:mb-16" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-wide text-secondary-ink">
            Contato e Pedidos
          </p>
          <h2
            className="mt-2 font-sans font-bold tracking-[-0.025em] leading-[1.1] text-foreground text-balance"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.95rem)' }}
          >
            Faça seu pedido ou converse direto com a nossa equipe.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Envie sua solicitação pelo formulário abaixo. Retornamos com a confirmação da fornada, valores finais e orientações de retirada ou entrega.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Informações de Atendimento e Resumo de Itens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-card sm:p-8">
              <h3 className="font-sans text-xl font-bold text-foreground">
                Informações de Atendimento
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Nosso atendimento confirma disponibilidade das fornadas, ponto de retirada e horários disponíveis no mesmo contato.
              </p>

              <dl className="mt-6 divide-y divide-border border-t border-border">
                <div className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-semibold text-foreground">Endereço e retirada</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">
                      Local de retirada informado diretamente na confirmação do seu pedido.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-semibold text-foreground">Horário das fornadas</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">
                      Horários de atendimento e retirada alinhados conforme a fornada do dia.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-semibold text-foreground">Canal direto</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">
                      Preencha seu telefone ou WhatsApp ao lado para receber retorno rápido da nossa equipe.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Resumo Interativo dos Itens Selecionados no Cardápio */}
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <h3 className="font-sans text-lg font-bold text-foreground">
                  Itens para encomenda
                </h3>
                <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                  {orderCount} {orderCount === 1 ? 'unidade' : 'unidades'}
                </span>
              </div>

              {orderItems.length === 0 ? (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Nenhum item adicionado pelo cardápio digital ainda. Você pode selecionar produtos acima ou descrever o que precisa diretamente no formulário.
                </p>
              ) : (
                <>
                  <ul className="mt-4 divide-y divide-border">
                    {orderItems.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground tabular-nums">
                            {item.unitLabel} · {formatBRL(item.price)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Diminuir ${item.name}`}
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground hover:bg-background cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[20px] text-center text-xs font-bold text-foreground tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${item.name}`}
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground hover:bg-background cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remover ${item.name}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-error-surface hover:text-error cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-sm font-semibold text-foreground">Total estimado</span>
                    <span className="font-sans text-xl font-bold text-primary tabular-nums">
                      {formatBRL(orderTotal)}
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Coluna Direita: Formulário de Contato e Pedido */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
            className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-card sm:p-10 lg:col-span-7"
          >
            {submittedReceipt ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2 rounded-lg bg-success-surface px-3.5 py-2 text-sm font-semibold text-success">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitação registrada</span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-foreground sm:text-3xl">
                  Recebemos seu contato, {submittedReceipt.name}.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Nossa equipe entrará em contato pelo número{' '}
                  <strong className="font-semibold text-foreground">{submittedReceipt.phone}</strong>{' '}
                  para confirmar os detalhes do seu atendimento ({submittedReceipt.subject}).
                </p>

                <div className="mt-6 rounded-xl border border-border bg-surface p-5 text-sm">
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-muted-foreground">Código de registro</span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {submittedReceipt.protocol}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-muted-foreground">Tipo de atendimento</span>
                    <span className="font-semibold text-foreground">{submittedReceipt.subject}</span>
                  </div>
                  {submittedReceipt.itemsCount > 0 && (
                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-muted-foreground">Itens incluídos</span>
                      <span className="font-semibold text-primary tabular-nums">
                        {submittedReceipt.itemsCount}{' '}
                        {submittedReceipt.itemsCount === 1 ? 'item' : 'itens'} ·{' '}
                        {formatBRL(submittedReceipt.total)}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedReceipt(null)}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-strong bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface cursor-pointer"
                >
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-sans text-2xl font-bold text-foreground">
                    Enviar pedido ou mensagem
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Preencha seus dados para iniciarmos o atendimento sem compromisso.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-foreground"
                    >
                      Nome completo <span className="text-primary">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ex.: Mariana Oliveira"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block min-h-[46px] w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-foreground"
                    >
                      Telefone ou WhatsApp <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(00) 00000-0000"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          phone: formatBrazilianPhone(e.target.value),
                        });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 block min-h-[46px] w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 tabular-nums transition-colors focus:border-primary focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-foreground"
                    >
                      E-mail <span className="text-xs font-normal text-muted-foreground">(opcional)</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="voce@exemplo.com.br"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 block min-h-[46px] w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-foreground"
                    >
                      Tipo de atendimento
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          subject: e.target.value as ContactFormState['subject'],
                        })
                      }
                      className="mt-2 block min-h-[46px] w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none"
                    >
                      <option value="Pedido do dia">Pedido do dia</option>
                      <option value="Encomenda para evento">Encomenda para evento</option>
                      <option value="Dúvida sobre cardápio">Dúvida sobre cardápio</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Detalhes do pedido ou mensagem{' '}
                    {orderItems.length === 0 && <span className="text-primary">*</span>}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Conte quais pães, bolos ou salgados você gostaria, data preferida e horário estimado de retirada."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 block w-full rounded-lg border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-muted-foreground">
                    Seus dados são utilizados exclusivamente para responder ao seu pedido.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-primary-hover active:scale-[0.98] sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Entrar em contato</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
