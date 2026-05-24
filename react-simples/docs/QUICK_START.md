# 🚀 Quick Start - React Auth App

## ⚡ Início Rápido (3 passos)

### 1️⃣ Instalar dependências

```bash
npm install
```

### 2️⃣ Iniciar desenvolvimento

```bash
npm run dev
```

### 3️⃣ Fazer login

- **Email**: qualquer email válido (ex: `user@example.com`)
- **Senha**: qualquer valor
- **App abre em**: http://localhost:5173

## 📖 Arquivos Essenciais para Leitura

| Arquivo                          | Por quê ler                      |
| -------------------------------- | -------------------------------- |
| **README.md**                    | Explicação completa do projeto   |
| **PROJETO_ESTRUTURA.md**         | Mapa visual da arquitetura       |
| **INTEGRATION_GUIDE.md**         | Como integrar com API real       |
| **src/types/index.ts**           | Entender os tipos usados         |
| **src/contexts/AuthContext.tsx** | Coração do gerenciamento de auth |
| **src/hooks/useAuth.ts**         | Como consumir autenticação       |
| **src/services/authService.ts**  | Lógica de autenticação           |

## 🎯 O que Já Está Pronto

✅ Autenticação com Context API  
✅ Persistência em localStorage  
✅ Login/Logout funcional  
✅ Dashboard protegido  
✅ Requisições autenticadas  
✅ Estados de loading/erro/vazio  
✅ TypeScript tipado  
✅ Componentes reutilizáveis  
✅ CSS Modules  
✅ React Router

## 🧪 Testando a Aplicação

### Login

1. Clique em "Entrar"
2. Digite qualquer email (ex: `teste@email.com`)
3. Digite qualquer senha
4. Clique em "Entrar"
5. Veja o dashboard com dados do usuário

### Dados Carregados

- **Perfil**: Dados do usuário logado
- **Posts**: Lista de posts do JSONPlaceholder API
- **Loading**: Vê o spinner carregando
- **Erro**: Desconecta e tenta novamente para ver tratamento

### Logout

- Clique no botão "Sair" no card do usuário
- Volta para login
- localStorage é limpo

## 💡 Próximas Ações

### Para Desenvolvimento

1. Adicione novas páginas em `src/pages/`
2. Crie componentes em `src/components/`
3. Adicione serviços em `src/services/`
4. Use `useAuth()` para acessar autenticação
5. Use `useAsync()` para requisições

### Para API Real

1. Leia `INTEGRATION_GUIDE.md`
2. Atualize `constants.ts` com URL da API
3. Modifique `authService.ts` para chamar seu backend
4. Implemente refresh token (veja guia)
5. Adicione tratamento de 401

### Para Produção

```bash
npm run build     # Gera dist/
npm run preview   # Testa build local
```

## 🔍 Estrutura de Pastas (Rápida)

```
src/
├── components/     ← Componentes reutilizáveis
├── contexts/       ← Context API (autenticação)
├── hooks/          ← Custom hooks (useAuth, useAsync)
├── pages/          ← Páginas (LoginPage, DashboardPage)
├── services/       ← Integração com API
├── types/          ← Tipos TypeScript
├── utils/          ← Utilitários (storage, constants)
├── App.tsx         ← Componente raiz
├── main.tsx        ← Ponto de entrada
└── index.css       ← Estilos globais
```

## 🎓 Padrões Principais

1. **Context API** → Estado global de autenticação
2. **Custom Hooks** → Acesso seguro ao contexto
3. **Services** → Lógica de negócio centralizada
4. **Types** → Tipagem TypeScript completa
5. **CSS Modules** → Estilos isolados
6. **localStorage** → Persistência de sessão

## 🐛 Troubleshooting

### Erro ao instalar

```bash
# Limpar cache
npm cache clean --force
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

### Porta 5173 já em uso

```bash
# Vite vai usar outra porta automaticamente
npm run dev

# Ou específica uma porta
npm run dev -- --port 3000
```

### localStorage não persiste

- Verificar se não está em modo privado do navegador
- Limpar localStorage: Abrir DevTools → Application → Clear Storage

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vitejs.dev)
- [Context API Guide](https://react.dev/reference/react/createContext)

## 🤝 Contribuindo

Estrutura pronta para expansão. Siga os padrões estabelecidos e a aplicação será fácil de manter.

---

**Pronto?** Execute `npm run dev` e comece! 🎉
