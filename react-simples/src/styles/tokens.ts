/**
 * Design Tokens
 * 
 * Sistema centralizado de design tokens para consistência visual.
 * Estes valores correspondem às CSS Custom Properties em index.css
 */

export const tokens = {
    /* ============== COLORS ============== */
    colors: {
        primary: '#0f5fd7',
        primaryLight: '#1e88e5',
        primaryDark: '#0d47a1',
        primaryBg: 'rgba(15, 95, 215, 0.08)',
        primaryBgLight: 'rgba(15, 95, 215, 0.1)',

        danger: '#d14343',
        dangerDark: '#b91c1c',
        dangerBg: 'rgba(209, 67, 67, 0.1)',

        text: {
            primary: '#0f172a',
            secondary: '#475569',
            muted: '#64748b',
            light: '#94a3b8',
        },

        border: 'rgba(148, 163, 184, 0.18)',
        borderLight: 'rgba(148, 163, 184, 0.1)',

        bg: {
            primary: '#ffffff',
            secondary: '#f8fafc',
            tertiary: '#f1f5f9',
        },
    },

    /* ============== SPACING ============== */
    spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '28px',
        '3xl': '32px',
        '4xl': '48px',
    },

    /* ============== TYPOGRAPHY ============== */
    typography: {
        fontFamily: {
            sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
            mono: '"Monaco", "Menlo", "Ubuntu Mono", monospace',
        },

        fontSize: {
            xs: '0.75rem',
            sm: '0.9rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
        },

        fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700,
        },
    },

    /* ============== BORDER RADIUS ============== */
    radius: {
        sm: '6px',
        md: '12px',
        lg: '20px',
        xl: '28px',
        full: '999px',
    },

    /* ============== SHADOWS ============== */
    shadows: {
        xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
        sm: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05)',
        lg: '0 12px 30px rgba(15, 95, 215, 0.18)',
        xl: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
    },

    /* ============== TRANSITIONS ============== */
    transitions: {
        fast: '150ms ease-in-out',
        base: '300ms ease-in-out',
        slow: '500ms ease-in-out',
    },

    /* ============== Z-INDEX ============== */
    zIndex: {
        dropdown: 100,
        modalBackdrop: 200,
        modal: 201,
        toast: 300,
    },
} as const;

/**
 * Helper para usar as variáveis CSS em JS
 * Útil quando precisa gerar estilos dinâmicos
 */
export function getCSSVariable(name: keyof typeof tokens): string {
    const cssVarMap: Record<string, string> = {
        'colors.primary': '--color-primary',
        'colors.primaryLight': '--color-primary-light',
        'colors.danger': '--color-danger',
        'spacing.md': '--space-md',
        'radius.sm': '--radius-sm',
        'shadows.lg': '--shadow-lg',
        'transitions.fast': '--transition-fast',
    };

    return `var(${cssVarMap[name] || name})`;
}

/**
 * Breakpoints para media queries
 */
export const breakpoints = {
    xs: 480,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
} as const;

/**
 * Media query helpers
 */
export const media = {
    xs: `(max-width: ${breakpoints.xs}px)`,
    sm: `(max-width: ${breakpoints.sm}px)`,
    md: `(max-width: ${breakpoints.md}px)`,
    lg: `(max-width: ${breakpoints.lg}px)`,
    xl: `(max-width: ${breakpoints.xl}px)`,
    '2xl': `(max-width: ${breakpoints['2xl']}px)`,
} as const;
