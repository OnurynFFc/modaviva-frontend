# ModaViva — Front-end de E-commerce de Moda

Front-end moderno, responsivo e escalável para um e-commerce de artigos de moda, construído com **React + TypeScript + Vite + Tailwind CSS**. A camada de dados é isolada em `src/services/api.ts`, com mock embutido e pronta para trocar por uma API REST real sem tocar na UI.

## Stack

| Camada | Tecnologia |
| --- | --- |
| UI | React 18 + TypeScript |
| Build | Vite 5 |
| Estilo | Tailwind CSS 3 |
| Rotas | React Router 6 |
| Estado global | Zustand (carrinho persistido em `localStorage`) |
| Dados | Camada de serviços com `fetch` + mock local |

## Funcionalidades

- **Home**: banner promocional, categorias principais, novidades, mais vendidos e newsletter.
- **Catálogo**: grid responsivo de produtos com paginação e skeletons de carregamento.
- **Filtros avançados**: categoria (masculino/feminino/infantil), tipo (camisetas, calças, vestidos, acessórios), tamanho (PP–GG), cor, faixa de preço e ordenação (mais recentes, mais vendidos, menor/maior preço) — tudo refletido na URL (links compartilháveis).
- **Página de produto**: galeria de imagens, seleção de cor e tamanho, quantidade, avaliações e produtos relacionados.
- **Carrinho**: drawer lateral + página dedicada, com alteração de quantidade, remoção e subtotal (persistido entre sessões).
- **Checkout (estrutura)**: formulário de contato e endereço, opções de entrega e pagamento (Pix, boleto, cartão) com confirmação simulada.
- **UX**: skeletons de carregamento, estados de erro com retry, estados vazios, `aria-labels` e design mobile-first.

## Como rodar

```bash
npm install
npm run dev       # http://localhost:5173
```

Outros scripts:

```bash
npm run build     # build de produção (dist/)
npm run preview   # serve o build localmente
npm run typecheck # valida tipos (tsc --noEmit)
```

## Variáveis de ambiente

Copie `.env.example` para `.env`:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `VITE_USE_MOCK` | `true` | `true` usa dados mock; `false` chama a API real |
| `VITE_API_URL` | `/api` | URL base da API REST |
| `VITE_MOCK_ERROR` | `false` | `true` força erros no mock (útil para testar estados de erro) |

## Endpoints esperados pela API real

| Método | Endpoint | Uso |
| --- | --- | --- |
| GET | `/products` | Listagem paginada com filtros e ordenação (query: `category`, `types`, `sizes`, `colors`, `min_price`, `max_price`, `search`, `sort`, `page`, `per_page`) |
| GET | `/products/:idOrSlug` | Detalhe do produto (aceita id ou slug) |
| POST | `/cart` | Valida/adiciona linha ao carrinho |
| POST | `/orders` | Fecha o pedido |

Com `VITE_USE_MOCK=false`, `src/services/api.ts` encaminha essas chamadas para `VITE_API_URL` sem nenhuma alteração na UI.

## Estrutura de pastas

```
src/
├── components/   # Componentes reutilizáveis (Header, ProductCard, FilterSidebar...)
├── pages/        # Páginas (Home, Catálogo, Produto, Carrinho, Checkout)
├── services/     # Camada de API (fetch + mock)
├── store/        # Estado global (carrinho — Zustand)
├── hooks/        # Hooks de dados (useProducts, useProduct, useDebounce)
├── types/        # Tipos de domínio compartilhados
├── utils/        # Formatação e rótulos
└── data/         # Catálogo mock
```

## Notas

- As imagens são **placeholders SVG locais** em `public/images/`; substitua pelas fotos reais (CDN) trocando as URLs em `src/data/products.ts`.
- Nomes, avaliações e preços são **dados mock** para demonstração.
- Próximos passos sugeridos: testes (Vitest + Testing Library), Storybook, CI (typecheck + build), i18n e autenticação.
