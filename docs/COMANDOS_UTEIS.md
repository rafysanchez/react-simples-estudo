# 🎯 Comandos Úteis - React Auth App

## 📦 Instalação e Setup

```bash
# Instalar todas as dependências
npm install

# Ou usar yarn
yarn install

# Limpar cache e reinstalar (se tiver problemas)
npm cache clean --force && rm -rf node_modules && npm install
```

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Abrir a aplicação (automático com Vite)
# http://localhost:5173

# Iniciar com porta específica
npm run dev -- --port 3000

# Iniciar com debug
npm run dev -- --debug
```

## 🏗️ Build e Deploy

```bash
# Build para produção
npm run build

# Visualizar build localmente
npm run preview

# Limpar arquivos gerados
rm -rf dist/
```

## 🔍 Qualidade de Código

```bash
# Verificar erros TypeScript
npx tsc --noEmit

# Rodar linter
npm run lint

# Fixar erros de linting (algumas regras)
npm run lint -- --fix
```

## 📁 Estrutura - Criar Novos Arquivos

### Nova Página

```bash
# Criar página em src/pages/
touch src/pages/NomePage.tsx
touch src/pages/NomePage.module.css

# Template básico para NomePage.tsx:
# import { useAuth } from '../hooks/useAuth'
# import styles from './NomePage.module.css'
#
# export function NomePage() {
#   const { user } = useAuth()
#   return <div className={styles.container}></div>
# }
```

### Novo Componente Reutilizável

```bash
# Criar em src/components/
touch src/components/NovoComponente.tsx
touch src/components/NovoComponente.module.css

# Template básico:
# interface NovoComponenteProps {
#   // props aqui
# }
#
# export function NovoComponente({ }: NovoComponenteProps) {
#   return <div></div>
# }
```

### Novo Service

```bash
# Criar em src/services/
touch src/services/novoService.ts

# Usar apiService para requisições
# import { apiService } from './apiService'
```

### Novo Hook

```bash
# Criar em src/hooks/
touch src/hooks/useNovoHook.ts

# Sempre exportar função com "use" no início
# export function useNovoHook() { }
```

## 🔧 Troubleshooting

### Erro: "módulo não encontrado"

```bash
# Limpar cache Vite
rm -rf node_modules/.vite

# Reinstalar
npm install
```

### Erro: "Porta 5173 já em uso"

```bash
# Vite usa próxima porta disponível automaticamente
npm run dev

# Ou matar processo na porta
# macOS/Linux
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### localStorage não funciona

```bash
# Verificar localStorage no DevTools
# F12 → Application → Local Storage → http://localhost:5173

# Limpar localStorage
localStorage.clear()

# Ver dados salvos
console.log(localStorage)
```

### TypeScript com erro

```bash
# Reconstruir tipos
npx tsc --noEmit

# Limpar cache TypeScript
rm -rf node_modules/.typescript

# Reinstalar
npm install
```

## 🔐 Git Útil

```bash
# Verificar status
git status

# Adicionar arquivos
git add .

# Commit
git commit -m "feat: descrição da mudança"

# Push
git push origin main

# Ver histórico
git log --oneline -10

# Reverter último commit
git reset --soft HEAD~1
```

## 📊 Análise e Monitoramento

```bash
# Ver tamanho dos arquivos
du -sh src/

# Ver dependências instaladas
npm list

# Ver atualizações disponíveis
npm outdated

# Atualizar pacotes
npm update

# Atualizar pacote específico
npm install package@latest
```

## 🚀 Performance

```bash
# Análise de bundle (se tiver webpack-bundle-analyzer)
npm run analyze

# Ver tamanho final de produção
npm run build && du -sh dist/
```

## 🔄 Desenvolvimento - Fluxo Completo

```bash
# 1. Começar novo trabalho
git checkout -b feature/nova-feature

# 2. Iniciar servidor
npm run dev

# 3. Fazer alterações
# ... editar arquivos ...

# 4. Verificar qualidade
npx tsc --noEmit
npm run lint

# 5. Testar no navegador
# Abrir http://localhost:5173 e testar

# 6. Commitar mudanças
git add .
git commit -m "feat: descrição clara"

# 7. Push
git push origin feature/nova-feature

# 8. Build final
npm run build
npm run preview
```

## 📚 Recursos Rápidos

```bash
# Documentação local
open docs/README.md         # macOS
xdg-open docs/README.md     # Linux
start docs/README.md        # Windows

# Ver estrutura de pastas
tree -L 3 -I node_modules

# Procurar por string em arquivos
grep -r "useAuth" src/

# Contar linhas de código
find src -name "*.tsx" -o -name "*.ts" | xargs wc -l
```

## 🎯 Snippets Comuns

### Usar autenticação em componente

```bash
# Copie este template:
# import { useAuth } from '../hooks/useAuth'
#
# export function MeuComponente() {
#   const { user, logout } = useAuth()
#   return <div>{user?.email}</div>
# }
```

### Fazer requisição autenticada

```bash
# Copie este template:
# import { useAsync } from '../hooks/useAsync'
# import { authService } from '../services/authService'
#
# const { data, loading, error, execute } = useAsync(
#   () => authService.fetchSomething()
# )
```

### Criar nova rota protegida

```bash
# Em App.tsx, adicione:
# <Route
#   path="/nova"
#   element={
#     <ProtectedRoute>
#       <NovaPage />
#     </ProtectedRoute>
#   }
# />
```

## ⚡ Atalhos VS Code Úteis

```
Cmd/Ctrl + Shift + P   → Command Palette
Cmd/Ctrl + /           → Comentar linha
Cmd/Ctrl + D           → Multi-select
Alt + Up/Down          → Mover linha
Cmd/Ctrl + K + C       → Comentar bloco
F2                     → Renomear símbolo
Cmd/Ctrl + F           → Buscar
Cmd/Ctrl + H           → Buscar e substituir
```

## 🐛 Debug

```bash
# Console logs
console.log('debug:', variavel)

# Inspect no navegador
# F12 → Console, Sources, Network

# React DevTools
# F12 → Components tab

# Network análise
# F12 → Network tab → fazer requisição

# Ver localStorage
# F12 → Application → Local Storage
```

## 📝 Padrão de Commit

```bash
# Use commits descritivos:
git commit -m "feat: adicionar novo componente"
git commit -m "fix: corrigir bug de autenticação"
git commit -m "refactor: reorganizar services"
git commit -m "docs: atualizar README"
git commit -m "style: formatar código"
git commit -m "test: adicionar testes"
```

## 🎯 Workflow Recomendado

```bash
# Dia 1: Setup
npm install
npm run dev
# ... testar login/dashboard ...

# Dia 2+: Feature
git checkout -b feature/x
npm run dev
# ... fazer alterações ...
npm run build
# ... testar ...
git commit -m "feat: x"

# Deploy
npm run build
# ... copiar dist/ para servidor ...
```

---

## 🚦 Status do Projeto

```bash
# Verificar tudo rapidamente
echo "TypeScript:" && npx tsc --noEmit
echo "Build:" && npm run build
echo "Done! ✅"
```

---

**Dica:** Salve este arquivo como referência rápida! 📌
