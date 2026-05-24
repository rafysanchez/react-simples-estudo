# 🎨 Guia de Estilos - CSS Design System

## 📋 Índice

1. [Estrutura](#estrutura)
2. [Paleta de Cores](#paleta-de-cores)
3. [Tipografia](#tipografia)
4. [Espaçamento](#espaçamento)
5. [Componentes Base](#componentes-base)
6. [CSS Modules](#css-modules)
7. [Dark Mode](#dark-mode)
8. [Responsividade](#responsividade)

---

## Estrutura

```
src/
├── index.css                          ← CSS Global (variáveis, resets)
├── styles/
│   ├── tokens.ts                      ← Design tokens em TypeScript
│   └── STYLES.md                      ← Este arquivo
│
├── components/
│   ├── common/
│   │   ├── Button.module.css          ← Estilos do Button
│   │   ├── Input.module.css           ← Estilos do Input
│   │   ├── Modal.module.css
│   │   └── ...
│   ├── layout/
│   │   └── AppLayout.module.css
│   └── ...
│
└── pages/
    ├── PageShell.module.css           ← Compartilhado entre páginas
    └── ...
```

### Camadas CSS

```
┌────────────────────────────────────────┐
│  GLOBAL (index.css)                    │
│  • CSS Custom Properties               │
│  • Resets universais                   │
│  • Estilos base (body, button, input)  │
│  • Dark mode preferences               │
└────────────┬───────────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│  COMPONENTES (*.module.css)            │
│  • Estilos encapsulados                │
│  • Reutilizam variáveis globais        │
│  • Sem conflitos de classe             │
└────────────────────────────────────────┘
```

---

## Paleta de Cores

### Cores Principais

| Nome              | Valor                     | Uso                               |
| ----------------- | ------------------------- | --------------------------------- |
| **Primary**       | `#0f5fd7`                 | Botões, links, acentos principais |
| **Primary Light** | `#1e88e5`                 | Hover states, gradientes          |
| **Primary Dark**  | `#0d47a1`                 | Pressed states, backgrounds       |
| **Primary BG**    | `rgba(15, 95, 215, 0.08)` | Backgrounds de destaque           |

### Cores de Erro/Perigo

| Nome            | Valor                    | Uso                     |
| --------------- | ------------------------ | ----------------------- |
| **Danger**      | `#d14343`                | Erros, exclusão, avisos |
| **Danger Dark** | `#b91c1c`                | Hover de danger         |
| **Danger BG**   | `rgba(209, 67, 67, 0.1)` | Backgrounds de erro     |

### Cores Neutras

| Nome               | Valor     | Uso                        |
| ------------------ | --------- | -------------------------- |
| **Text Primary**   | `#0f172a` | Textos principais          |
| **Text Secondary** | `#475569` | Textos secundários, labels |
| **Text Muted**     | `#64748b` | Placeholders, hints        |
| **Text Light**     | `#94a3b8` | Textos desativados         |

### Cores de Fundo

| Nome             | Valor     | Uso                        |
| ---------------- | --------- | -------------------------- |
| **BG Primary**   | `#ffffff` | Fundo padrão de cards      |
| **BG Secondary** | `#f8fafc` | Fundo secundário da página |
| **BG Tertiary**  | `#f1f5f9` | Backgrounds desativados    |

### Como Usar em CSS

```css
/* Usar variáveis CSS */
.button {
  background: var(--color-primary);
  color: #fff;
}

.input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg-light);
}

.error {
  color: var(--color-danger);
}
```

### Como Usar em TypeScript

```typescript
import { tokens } from '../styles/tokens';

export function MyComponent() {
  const buttonStyle = {
    backgroundColor: tokens.colors.primary,
    color: '#fff',
  };

  return <button style={buttonStyle}>Click</button>;
}
```

---

## Tipografia

### Font Families

```css
/* Sans Serif (padrão) */
font-family: var(--font-family-sans);

/* Monospace (código) */
font-family: var(--font-family-mono);
```

### Font Sizes

| Token              | Valor           | Uso                     |
| ------------------ | --------------- | ----------------------- |
| `--font-size-xs`   | 0.75rem (12px)  | Badges, pequenos labels |
| `--font-size-sm`   | 0.9rem (14px)   | Labels, hints           |
| `--font-size-base` | 1rem (16px)     | Corpo de texto padrão   |
| `--font-size-lg`   | 1.125rem (18px) | Subtítulos              |
| `--font-size-xl`   | 1.25rem (20px)  | Títulos menores         |
| `--font-size-2xl`  | 1.5rem (24px)   | Títulos principais      |

### Font Weights

| Token                    | Valor | Uso            |
| ------------------------ | ----- | -------------- |
| `--font-weight-normal`   | 400   | Texto regular  |
| `--font-weight-medium`   | 500   | Ênfase leve    |
| `--font-weight-semibold` | 600   | Labels, botões |
| `--font-weight-bold`     | 700   | Títulos        |

### Exemplo

```css
.heading {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  font-family: var(--font-family-sans);
}

.label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
}
```

---

## Espaçamento

### Scale de Espaçamento

```
--space-xs:   4px    (14rem)
--space-sm:   8px    (0.5rem)
--space-md:   12px   (0.75rem)  ← padrão
--space-lg:   16px   (1rem)
--space-xl:   24px   (1.5rem)
--space-2xl:  28px   (1.75rem)
--space-3xl:  32px   (2rem)
--space-4xl:  48px   (3rem)
```

### Como Usar

```css
/* Padding */
.card {
  padding: var(--space-xl);
}

/* Margin */
.section {
  margin-bottom: var(--space-2xl);
}

/* Gap em flex/grid */
.buttons {
  display: flex;
  gap: var(--space-md);
}

/* Espaçamento combinado */
.container {
  padding: var(--space-xl) var(--space-2xl);
  gap: var(--space-lg);
}
```

---

## Componentes Base

### Button

Variantes de color:

- **primary** - Ação principal (azul)
- **secondary** - Ação secundária (branco com borda)
- **ghost** - Sem borda (translúcido)
- **danger** - Ação destrutiva (vermelho)

Tamanhos:

- **sm** - 36px height
- **md** - 42px height (padrão)
- **lg** - 48px height

```typescript
import { Button } from '../components/common/Button';

<Button variant="primary" size="md">Salvar</Button>
<Button variant="secondary" size="sm">Cancelar</Button>
<Button variant="danger" size="lg">Deletar</Button>
<Button variant="ghost">Mais opções</Button>
<Button fullWidth>Ação em full width</Button>
<Button disabled>Desativado</Button>
```

### Input

```typescript
import { Input } from '../components/common/Input';

<Input
  label="Email"
  type="email"
  placeholder="seu@email.com"
  hint="Use seu email corporativo"
/>

<Input
  label="Senha"
  type="password"
  error="Senha incorreta"
/>

<Input
  label="Desativado"
  disabled
/>
```

### Componentes disponíveis

- **Button** - `src/components/common/Button.tsx`
- **Input** - `src/components/common/Input.tsx`
- **Modal** - `src/components/common/Modal.tsx`
- **LoadingSpinner** - `src/components/common/LoadingSpinner.tsx`
- **EmptyState** - `src/components/common/EmptyState.tsx`
- **Table** - `src/components/common/Table.tsx`
- **Alert** - `src/components/Alert.tsx`

---

## CSS Modules

### Estrutura de um Componente

```typescript
// Button.tsx
import styles from './Button.module.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', children }: ButtonProps) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${styles[size]}`}>
      {children}
    </button>
  );
}
```

```css
/* Button.module.css */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-fast);
  cursor: pointer;
}

.primary {
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-light)
  );
  color: #fff;
  box-shadow: var(--shadow-lg);
}

.md {
  min-height: 42px;
  padding: 0 calc(var(--space-lg) + 4px);
  font-size: var(--font-size-base);
}
```

### Boas Práticas

✅ **Use variáveis CSS** em vez de valores hardcoded  
✅ **Componentes independentes** - cada um tem seu arquivo `.module.css`  
✅ **Reutilize o PageShell.module.css** para layouts de página  
✅ **Naming simples** - `.button`, `.primary`, `.md` (sem BEM complexo)  
✅ **Transitions via variável** - `transition: all var(--transition-fast)`

---

## Dark Mode

O projeto suporta dark mode através de `prefers-color-scheme: dark`.

### Variáveis em Dark Mode

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-text-primary: #f1f5f9;
    --color-text-secondary: #cbd5e1;
    --color-bg-primary: #1e293b;
    --color-bg-secondary: #0f172a;
    /* ... todas as cores ajustadas */
  }
}
```

### Como funciona

1. Sistema operacional detecta preferência (macOS, Windows, Linux)
2. CSS automaticamente aplica cores escuras
3. Nenhuma mudança necessária no código JavaScript

### Teste Dark Mode

```bash
# macOS
Configurações > Acessibilidade > Aparência > Claro/Escuro

# Windows 11
Configurações > Personalização > Cores
```

---

## Responsividade

### Breakpoints

```typescript
import { breakpoints, media } from "../styles/tokens";

// Valores disponíveis
breakpoints.xs; // 480px
breakpoints.sm; // 640px
breakpoints.md; // 768px
breakpoints.lg; // 1024px
breakpoints.xl; // 1280px
breakpoints["2xl"]; // 1536px
```

### Media Queries

```css
/* Mobile first approach */
.container {
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

/* Tablet */
@media (min-width: 640px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Funções CSS Responsivas

```css
/* Padding responsivo */
.card {
  padding: clamp(var(--space-lg), 5vw, var(--space-2xl));
}

/* Font size responsivo */
.heading {
  font-size: clamp(1.5rem, 5vw, 3rem);
}

/* Grid responsivo */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}
```

---

## Exemplo Prático Completo

```typescript
// MyCard.tsx
import styles from './MyCard.module.css';

interface MyCardProps {
  title: string;
  description: string;
}

export function MyCard({ title, description }: MyCardProps) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
```

```css
/* MyCard.module.css */
.card {
  padding: var(--space-xl);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg-primary);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-md);
}

.description {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

@media (max-width: 640px) {
  .card {
    padding: var(--space-lg);
  }

  .title {
    font-size: var(--font-size-lg);
  }
}
```

---

## Checklist para Novos Componentes

- [ ] Criar `ComponentName.tsx`
- [ ] Criar `ComponentName.module.css`
- [ ] Usar apenas CSS Custom Properties em `--color-*`, `--space-*`, `--radius-*`
- [ ] Adicionar `transition: all var(--transition-fast)` em hover/focus
- [ ] Testar em light mode e dark mode
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Documentar props e variantes em comentários
- [ ] Exemplo de uso em `STYLES.md`

---

## Recursos Úteis

- CSS Custom Properties: https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- Dark Mode: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme
- CSS Grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- Flexbox: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout

---

**Última atualização:** 8 de abril de 2026
