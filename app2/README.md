# NutriBalance MVP

MVP de e-commerce de nutrição balanceada com vitrine, checkout e dashboard administrativo. O projeto utiliza React + Vite, Bootstrap 5 e integrações mockadas do Mercado Pago (Checkout Transparente) para facilitar a troca futura por n8n.

## Funcionalidades

- **Loja pública** com catálogo, filtros por categoria/dieta/tags, detalhes do produto e carrinho com persistência em `localStorage`.
- **Checkout completo** com coleta de dados do cliente/endereço, abas de pagamento Cartão e Pix, resumo do pedido e página de confirmação com consulta de status.
- **Dashboard admin** com KPIs, gráficos (Recharts) de vendas, participação de meios de pagamento, top produtos e tabelas de pedidos/clientes recentes.
- **Gestão admin** com CRUD mockado de produtos, gestão de pedidos (atualização de status) e listagem de clientes e LTV.
- **Serviços isolados** (`services/`) que usam um `apiClient` capaz de trocar o mock local por endpoints reais do n8n/Mercado Pago sem refatorações grandes.

## Stack

- React + Vite
- Bootstrap 5
- React Router
- Recharts
- Context API para carrinho
- ESLint + Prettier

## Estrutura

```
src/
  app/
    providers/        # Providers globais (router, contextos)
    routes/            # Definição das rotas públicas e privadas
  components/         # Layout compartilhado, gráficos e tabelas
  features/
    auth/             # Login mock e guard de admin
    cart/             # Contexto e página de carrinho
    checkout/         # Checkout e confirmação
    customers/        # Tela admin de clientes
    dashboard/        # Dashboard admin
    orders/           # Gestão de pedidos
    products/         # Catálogo e CRUD de produtos
  mocks/              # Dados mockados (produtos, clientes, pedidos)
  services/           # apiClient, mockServer e integrações Mercado Pago
  utils/              # Helpers de moeda, storage, validações
```

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste conforme necessário:

```
VITE_API_BASE_URL=/api
VITE_MP_PUBLIC_KEY=pk_test_your_public_key
```

Quando `VITE_API_BASE_URL=/api`, o `apiClient` usa o `mockServer` local. Basta alterar para o endpoint do n8n futuramente.

## Scripts

```bash
npm install        # instalar dependências
npm run dev        # ambiente de desenvolvimento
npm run build      # build de produção
npm run preview    # preview do build
npm run lint       # checagem de lint
```

## Próximos passos sugeridos

- Conectar `apiClient` a endpoints reais do n8n (payments/order management).
- Substituir o mock do Mercado Pago pelo SDK oficial (tokenização segura em produção).
- Adicionar autenticação real para administradores e proteção via middleware.
- Incluir testes automatizados para fluxos críticos (checkout, carrinho, dashboard).
