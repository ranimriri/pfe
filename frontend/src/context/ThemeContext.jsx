import { createContext, useContext, useState, useMemo } from 'react';
import { createTheme, ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const ThemeContext = createContext();

const getDesignTokens = (mode) => ({
    palette: {
        mode,
        ...(mode === 'dark'
            ? {
                primary: { main: '#6C63FF', light: '#8B85FF', dark: '#4A42DB' },
                secondary: { main: '#FF6B9D', light: '#FF8FB5', dark: '#DB4A7A' },
                background: {
                    default: '#0A0E1A',
                    paper: '#111827',
                },
                text: { primary: '#F1F5F9', secondary: '#94A3B8' },
                success: { main: '#22C55E' },
                warning: { main: '#F59E0B' },
                error: { main: '#EF4444' },
                info: { main: '#3B82F6' },
                divider: 'rgba(148, 163, 184, 0.12)',
            }
            : {
                primary: { main: '#6C63FF', light: '#8B85FF', dark: '#4A42DB' },
                secondary: { main: '#FF6B9D', light: '#FF8FB5', dark: '#DB4A7A' },
                background: {
                    default: '#F8FAFC',
                    paper: '#FFFFFF',
                },
                text: { primary: '#1E293B', secondary: '#64748B' },
                success: { main: '#16A34A' },
                warning: { main: '#D97706' },
                error: { main: '#DC2626' },
                info: { main: '#2563EB' },
            }),
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 800, letterSpacing: '-0.02em' },
        h2: { fontWeight: 700, letterSpacing: '-0.01em' },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 600 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
        button: { fontWeight: 600, textTransform: 'none' },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: '10px 24px',
                    fontSize: '0.95rem',
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #6C63FF 0%, #8B85FF 100%)',
                    boxShadow: '0 4px 14px rgba(108, 99, 255, 0.4)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #5A52E0 0%, #7A74FF 100%)',
                        boxShadow: '0 6px 20px rgba(108, 99, 255, 0.5)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: mode === 'dark'
                        ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                        : '0 4px 20px rgba(0, 0, 0, 0.08)',
                    backdropFilter: 'blur(10px)',
                    border: mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.04)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 10,
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 500,
                },
            },
        },
    },
});

export function ThemeContextProvider({ children }) {
    const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'dark');

    const toggleTheme = () => {
        const newMode = mode === 'dark' ? 'light' : 'dark';
        setMode(newMode);
        localStorage.setItem('theme', newMode);
    };

    const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <MUIThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </MUIThemeProvider>
        </ThemeContext.Provider>
    );
}

export const useThemeContext = () => useContext(ThemeContext);
