# 📊 Estrutura do Projeto - Mapa Visual

```
react-simples/
│
├── 📄 Configuração e Setup
│   ├── package.json              ← Dependências e scripts
│   ├── tsconfig.json             ← Configuração TypeScript
│   ├── tsconfig.node.json        ← Config TS para ferramentas
│   ├── vite.config.ts            ← Configuração Vite
│   ├── eslint.config.js          ← Regras de linting
│   ├── index.html                ← HTML principal
│   ├── setup.sh                  ← Script de setup
│   └── .gitignore                ← Arquivos ignorados
│
├── 📚 Documentação (docs/)
│   ├── README.md                 ← Guia principal do projeto
│   ├── QUICK_START.md            ← Início rápido
│   ├── INTEGRATION_GUIDE.md      ← Como integrar com API real
│   ├── INDEX.md                  ← Índice de documentação
│   └── PROJETO_ESTRUTURA.md      ← Este arquivo
│
└── src/                           ← Código-fonte da aplicação
    │
    ├── 🎨 Componentes Reutilizáveis (components/)
    │   ├── Alert.tsx             ← Alert, Loading, EmptyState
    │   ├── Alert.module.css
    │   ├── LoginForm.tsx          ← Formulário de login
    │   ├── LoginForm.module.css
    │   ├── UserCard.tsx           ← Card do usuário logado
    │   ├── UserCard.module.css
    │   └── ProtectedRoute.tsx     ← Rota protegida para auth
    │
    ├── 🔐 Autenticação (contexts/)
    │   └── AuthContext.tsx        ← Context API de autenticação
    │                               • Gerencia user, token, isLoading
    │                               • Persiste em localStorage
    │                               • Expõe login(), logout()
    │
    ├── 🎣 Custom Hooks (hooks/)
    │   ├── useAuth.ts             ← Hook para usar AuthContext
    │   │                            • Garante que está dentro do provider
    │   │                            • Tipado com TypeScript
    │   └── useAsync.ts            ← Hook genérico para async/await
    │                               • Gerencia loading, error, data
    │                               • Reutilizável para qualquer Promise
    │
    ├── 📄 Páginas (pages/)
    │   ├── LoginPage.tsx          ← Tela de login
    │   ├── LoginPage.module.css
    │   ├── DashboardPage.tsx      ← Dashboard com dados do usuário
    │   │                           • Exibe perfil do usuário
    │   │                           • Carrega e exibe posts da API
    │   │                           • Trata loading, erro, lista vazia
    │   └── DashboardPage.module.css
    │
    ├── 🔗 Serviços (services/)
    │   ├── apiService.ts          ← Serviço HTTP genérico
    │   │                           • GET e POST com Bearer token
    │   │                           • Tratamento centralizado de erros
    │   │                           • Respostas padronizadas
    │   └── authService.ts         ← Serviço de autenticação
    │                               • login() → simula API
    │                               • fetchUserProfile()
    │                               • fetchUserPosts()
    │
    ├── 📋 Tipos TypeScript (types/)
    │   └── index.ts               ← Tipos globais
    │                               • User, AuthResponse
    │                               • LoginPayload, ApiResponse
    │                               • AuthContextType
    │
    ├── 🛠️ Utilitários (utils/)
    │   ├── constants.ts           ← URLs, chaves de storage
    │   └── storage.ts             ← Wrapper de localStorage
    │                               • setUser, getUser
    │                               • setToken, getToken
    │                               • clear, hasSession
    │
    ├── 🎨 Estilos
    │   └── index.css              ← Estilos globais
    │
    ├── ⚛️ Arquivo Principal
    │   ├── App.tsx                ← Componente raiz
    │   │                           • BrowserRouter setup
    │   │                           • Routes (login, dashboard)
    │   │                           • AuthProvider wrapper
    │   └── main.tsx               ← Ponto de entrada
```

## 🎯 Fluxo de Dados

```
App.tsx
   │
   ├─ BrowserRouter
   │   └─ AuthProvider
   │       └─ Routes
   │           ├─ /login → LoginPage
   │           │   └─ LoginForm
   │           │       └─ calls authService.login()
   │           │           └─ updates AuthContext
   │           │
   │           └─ /dashboard → ProtectedRoute
   │               └─ DashboardPage
   │                   ├─ UserCard (uses useAuth)
   │                   └─ Posts (uses useAsync + authService)
```

## 🔄 Ciclo de Vida da Autenticação

```
1. Inicialização (App startup)
   ├─ AuthProvider monta
   ├─ useEffect lê localStorage
   ├─ Restaura user e token se existem
   └─ setIsLoading(false)

2. Login
   ├─ Usuário preenche formulário
   ├─ LoginForm.onSubmit → useAuth.login()
   ├─ AuthContext.login() chama authService.login()
   ├─ Salva user e token em localStorage
   ├─ Atualiza contexto
   └─ Navigate para /dashboard

3. Dashboard
   ├─ ProtectedRoute verifica isAuthenticated
   ├─ UserCard exibe dados do usuário
   ├─ DashboardPage carrega posts
   ├─ useAsync + authService.fetchUserPosts()
   ├─ Posts são exibidos (ou erro/vazio)
   └─ Usuário pode fazer logout

4. Logout
   ├─ UserCard.logout → useAuth.logout()
   ├─ AuthContext.logout() limpa dados
   ├─ storage.clear() remove localStorage
   ├─ Contexto atualiza
   └─ Navigate para /login
```

## 📝 Padrões de Design

### 1. **Context API + Custom Hook**

```
AuthContext.tsx (gerencia estado)
        ↓
    useAuth.ts (acesso seguro)
        ↓
Componentes (consomem hook)
```

### 2. **Service Layer**

```
Components → Services → API
  (UI)      (lógica)   (dados)
```

### 3. **Custom Hooks Genéricos**

```
useAsync.ts (loading, error, data, execute)
        ↓
Qualquer operação assíncrona
```

### 4. **CSS Modules**

```
Componente.tsx + Componente.module.css
(evita conflitos de classe)
```

## 🚀 Como Estender

### Adicionar Nova Página Protegida

```tsx
// 1. Criar em pages/NovaPage.tsx
// 2. Adicionar Route em App.tsx
<Route
  path="/nova"
  element={
    <ProtectedRoute>
      <NovaPage />
    </ProtectedRoute>
  }
/>
```

### Adicionar Nova Requisição Autenticada

```tsx
// 1. Adicionar em services/authService.ts
async fetchNovosDados() {
  return await apiService.get('/endpoint', true)
}

// 2. Usar em componente com useAsync
const { data, loading, error, execute } = useAsync(
  () => authService.fetchNovosDados()
)
```

### Integrar com API Real

```tsx
// Ver docs/INTEGRATION_GUIDE.md para:
// - Atualizar authService.ts
// - Adicionar refresh token
// - Configurar interceptor de 401
// - Usar process.env para URLs
```

## 📦 Dependências Principais

| Pacote           | Uso          | Versão  |
| ---------------- | ------------ | ------- |
| react            | Framework UI | ^18.2.0 |
| react-dom        | Rendering    | ^18.2.0 |
| react-router-dom | Roteamento   | ^6.20.0 |
| typescript       | Tipagem      | ^5.2.2  |
| vite             | Build tool   | ^5.0.2  |

## ✅ Checklist de Boas Práticas Implementadas

- ✓ Componentes pequenos e focados
- ✓ Sem lógica de negócio em componentes
- ✓ Services centralizados
- ✓ Custom hooks reutilizáveis
- ✓ TypeScript com tipagem completa
- ✓ Context API com useMemo
- ✓ localStorage para persistência
- ✓ try/catch em async
- ✓ Tratamento de loading/erro/vazio
- ✓ CSS Modules isolados
- ✓ Componentes reutilizáveis
- ✓ ProtectedRoute simples
- ✓ Código limpo e comentado
- ✓ Estrutura escalável

## 🎓 O que Você Aprender

1. **Context API** - gerenciamento de estado global
2. **Custom Hooks** - lógica reutilizável
3. **TypeScript** - tipagem forte
4. **Services** - separação de responsabilidades
5. **localStorage** - persistência de dados
6. **React Router** - roteamento e proteção
7. **Async/Await** - operações assíncronas
8. **Clean Code** - organização profissional
