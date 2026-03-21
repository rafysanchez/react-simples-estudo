# React Auth App 🔐

Um aplicativo React moderno com autenticação, seguindo boas práticas de organização, legibilidade e manutenção.

## 🎯 Características

- ✅ Autenticação com Context API
- ✅ Persistência de sessão em localStorage
- ✅ Consumo de API protegida com Bearer token
- ✅ TypeScript com tipagem completa
- ✅ Componentes reutilizáveis
- ✅ Separação por responsabilidades
- ✅ Clean Code e boas práticas
- ✅ Loading, erro e estado vazio tratados
- ✅ ProtectedRoute simples

## 📁 Estrutura do Projeto

```.
src/
├── components/          # Componentes reutilizáveis
│   ├── Alert.tsx       # Alert, Loading, EmptyState
│   ├── LoginForm.tsx   # Formulário de login
│   ├── UserCard.tsx    # Card do usuário
│   └── ProtectedRoute.tsx  # Rota protegida
│
├── contexts/           # Context API
│   └── AuthContext.tsx # Contexto de autenticação
│
├── hooks/              # Custom hooks
│   ├── useAuth.ts      # Hook para usar AuthContext
│   └── useAsync.ts     # Hook genérico para chamadas assíncronas
│
├── pages/              # Páginas da aplicação
│   ├── LoginPage.tsx   # Página de login
│   └── DashboardPage.tsx  # Página do dashboard
│
├── services/           # Serviços de integração
│   ├── apiService.ts   # Serviço genérico de API
│   └── authService.ts  # Serviço de autenticação
│
├── types/              # Tipos TypeScript
│   └── index.ts        # Tipos globais
│
├── utils/              # Utilitários
│   ├── constants.ts    # Constantes
│   └── storage.ts      # Utilitários de localStorage
│
├── App.tsx             # Componente raiz
└── main.tsx            # Ponto de entrada
```

## 🎨 Componentes Principais

### AuthContext

- **Responsabilidade**: Gerenciar estado de autenticação global
- **O que expõe**: user, token, isAuthenticated, isLoading, error, login(), logout(), clearError()
- **Boas práticas**:
  - useMemo para evitar re-renders desnecessários
  - Recupera sessão do localStorage ao inicializar
  - Salva sessão ao fazer login
  - Limpa dados ao fazer logout

### useAuth Hook

- **Responsabilidade**: Fornecer acesso seguro ao contexto de autenticação
- **O que expõe**: Todos os dados e métodos do AuthContext
- **Boas práticas**:
  - Lança erro se usado fora do AuthProvider
  - Tipado com TypeScript

### AuthService

- **Responsabilidade**: Encapsular lógica de autenticação
- **O que expõe**: login(), fetchUserProfile(), fetchUserPosts()
- **Boas práticas**:
  - Separa requisições autenticadas das não autenticadas
  - Simula chamadas de API para exemplo
  - Pronto para integrar com API real

### ApiService

- **Responsabilidade**: Gerenciar requisições HTTP
- **O que expõe**: get(), post()
- **Boas práticas**:
  - Adiciona Bearer token automaticamente
  - Tratamento de erros centralizado
  - Respostas padronizadas

### Componentes de UI

- **Alert**: Exibe alertas com tipos (error, success, info, warning)
- **Loading**: Spinner de carregamento
- **EmptyState**: Mensagem para lista vazia
- **LoginForm**: Formulário de login com validação
- **UserCard**: Card com dados do usuário logado

### ProtectedRoute

- **Responsabilidade**: Proteger rotas autenticadas
- **Comportamento**:
  - Verifica se está autenticado
  - Redireciona para login se não autenticado
  - Mostra loading enquanto verifica autenticação

## 🚀 Como Usar

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar desenvolvimento

```bash
npm run dev
```

O app abrirá em http://localhost:5173

### 3. Fazer login

- Email: Qualquer email válido (ex: user@example.com)
- Senha: Qualquer valor
- A sessão será salva no localStorage

## 📊 Fluxo de Autenticação

```
Iniciar App
    ↓
AuthProvider restaura sessão do localStorage
    ↓
Se logado → Dashboard | Se não logado → Login
    ↓
Login: usuário entra credenciais
    ↓
AuthService.login() simula API
    ↓
Salva user e token no localStorage
    ↓
Contexto atualiza e app navega para Dashboard
    ↓
Dashboard pode usar dados do usuário e fazer requisições autenticadas
    ↓
Logout limpa localStorage e volta para Login
```

## 🔒 Segurança

- Token salvo em localStorage (em produção, considere usar httpOnly cookies)
- Bearer token enviado em todas as requisições protegidas
- Sessão restaurada automaticamente ao recarregar a página
- Logout limpa completamente os dados

## 📝 Exemplos de Uso

### Usar autenticação em um componente

```tsx
import { useAuth } from "../hooks/useAuth";

function MyComponent() {
  const { user, token, isAuthenticated, login, logout } = useAuth();

  return <div>{user?.email}</div>;
}
```

### Fazer requisição autenticada

```tsx
import { authService } from "../services/authService";
import { useAsync } from "../hooks/useAsync";

const { data, loading, error, execute } = useAsync(() =>
  authService.fetchUserPosts("123"),
);
```

### Criar nova página protegida

```tsx
import { ProtectedRoute } from "../components/ProtectedRoute";

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>;
```

## 🔄 Futura Integração com API Real

### Para integrar com backend real:

1. **Atualizar authService.ts**:

```tsx
async login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await apiService.post<AuthResponse>(
    '/auth/login',
    payload,
    false // sem autenticação
  )

  if (!response.success) {
    throw new Error(response.error)
  }

  return response.data!
}
```

2. **Adicionar refresh token** (opcional):

```tsx
// Adicionar em AuthContext
const refreshToken = async () => {
  try {
    const response = await apiService.post(
      "/auth/refresh",
      {
        token: token,
      },
      false,
    );
    // Atualizar token
  } catch (error) {
    logout();
  }
};
```

3. **Interceptor para 401**:

```tsx
// Em apiService.ts, tratar 401 e fazer refresh
if (response.status === 401) {
  await refreshToken();
  // Retry requisição
}
```

## 🛠️ Tecnologias

- **React 18** - Framework UI
- **TypeScript** - Tipagem
- **React Router** - Roteamento
- **CSS Modules** - Estilos isolados
- **Vite** - Build tool

## 📚 Padrões Utilizados

- **Context API** - Estado global
- **Custom Hooks** - Lógica reutilizável
- **Compound Components** - Flexibilidade
- **Separation of Concerns** - Responsabilidades claras
- **Single Responsibility Principle** - Um arquivo, uma responsabilidade

## ✅ Checklist de Boas Práticas

- ✓ Componentes pequenos e focados
- ✓ Props bem tipadas
- ✓ Sem lógica de negócio em componentes
- ✓ Services centralizados
- ✓ Tratamento de erro e loading
- ✓ localStorage para persistência
- ✓ useMemo no provider
- ✓ try/catch em operações assíncronas
- ✓ Validação de respostas de API
- ✓ Código limpo e comentado quando necessário
- ✓ Reutilização de componentes
- ✓ TypeScript com tipos explícitos

## 📄 Licença

MIT
