import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface/70 py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#inicio"
            className="font-sans text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            Panificadora Primícias
          </a>
          <p className="mt-1 text-xs text-muted-foreground">
            Pães de fermentação natural, bolos caseiros, confeitaria e salgados artesanais.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <a href="#inicio" className="transition-colors hover:text-foreground">
            Início
          </a>
          <a href="#produtos" className="transition-colors hover:text-foreground">
            Produtos
          </a>
          <a href="#sobre" className="transition-colors hover:text-foreground">
            Sobre
          </a>
          <a href="#contato" className="transition-colors hover:text-foreground">
            Contato
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          © 2026 Panificadora Primícias. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
